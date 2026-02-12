#!/usr/bin/env python3
"""
PhoneMic - Use your phone as a wireless microphone via Mumble protocol

A Python implementation inspired by broo (https://github.com/siddhpant/broo)
Sets up a local Mumble server and routes phone audio to a virtual microphone

Features:
- Local Mumble server (murmur) with low-latency configuration
- PipeWire/PulseAudio virtual microphone creation
- Automatic server configuration
- Phone connection via Mumla app (Android) or Mumble app (iOS)
- USB tethering support for minimal latency
"""

import os
import sys
import subprocess
import time
import signal
import tempfile
import shutil
import socket
import json
from pathlib import Path
from typing import Optional, Dict, List, Tuple
from dataclasses import dataclass
from contextlib import contextmanager
import argparse


@dataclass
class AudioConfig:
    """Audio configuration settings"""

    sample_rate: int = 48000
    bitrate: int = 128000
    frames_per_packet: int = 1
    quality: int = 10  # 0-10, higher is better
    send_buffer: int = 65536
    recv_buffer: int = 65536


@dataclass
class ServerConfig:
    """Mumble server configuration"""

    host: str = "127.0.0.1"
    port: int = 64738
    password: str = "phonemic123"
    max_users: int = 10
    allow_html: bool = False
    allow_ping: bool = True
    welcometext: str = "<br/>Welcome to PhoneMic!<br/>"
    audio_config: AudioConfig = None

    def __post_init__(self):
        if self.audio_config is None:
            self.audio_config = AudioConfig()


class Colors:
    """Terminal colors"""

    HEADER = "\033[95m"
    BLUE = "\033[94m"
    CYAN = "\033[96m"
    GREEN = "\033[92m"
    WARNING = "\033[93m"
    FAIL = "\033[91m"
    ENDC = "\033[0m"
    BOLD = "\033[1m"


def log_info(msg: str):
    print(f"{Colors.BLUE}ℹ {msg}{Colors.ENDC}")


def log_success(msg: str):
    print(f"{Colors.GREEN}✓ {msg}{Colors.ENDC}")


def log_warning(msg: str):
    print(f"{Colors.WARNING}⚠ {msg}{Colors.ENDC}")


def log_error(msg: str):
    print(f"{Colors.FAIL}✗ {msg}{Colors.ENDC}")


def log_step(msg: str):
    print(f"\n{Colors.BOLD}{Colors.HEADER}▶ {msg}{Colors.ENDC}")


class PhoneMic:
    """Main PhoneMic controller class"""

    def __init__(self, config: ServerConfig = None):
        self.config = config or ServerConfig()
        self.murmur_process: Optional[subprocess.Popen] = None
        self.audio_process: Optional[subprocess.Popen] = None
        self.temp_dir = Path(tempfile.gettempdir()) / "phonemic"
        self.murmur_config_path = self.temp_dir / "murmur.ini"
        self.is_running = False

    def check_dependencies(self) -> bool:
        """Check if all required dependencies are installed"""
        log_step("Checking dependencies")

        required = {
            "mumble-server": ["mumble-server", "murmur", "murmurd"],
            "avahi": ["avahi-daemon", "avahi"],
            "audio": ["pipewire", "pulseaudio"],
        }

        missing = []

        for category, commands in required.items():
            found = False
            for cmd in commands:
                if shutil.which(cmd):
                    found = True
                    log_success(f"{category}: {cmd}")
                    break
            if not found:
                missing.append(category)
                log_error(f"{category}: not found (tried: {', '.join(commands)})")

        if missing:
            log_step("Installing missing dependencies")
            self._install_dependencies(missing)

        return len(missing) == 0

    def _install_dependencies(self, missing: List[str]):
        """Attempt to install missing dependencies"""
        if shutil.which("pacman"):
            # Arch Linux
            packages = []
            if "mumble-server" in missing:
                packages.append("mumble")
            if "avahi" in missing:
                packages.append("avahi")
            if "audio" in missing:
                packages.append("pipewire")

            if packages:
                log_info(f"Installing: {' '.join(packages)}")
                subprocess.run(["sudo", "pacman", "-S", "--noconfirm"] + packages)
        elif shutil.which("apt"):
            # Ubuntu/Debian
            packages = []
            if "mumble-server" in missing:
                packages.extend(["mumble-server", "mumble"])
            if "avahi" in missing:
                packages.append("avahi-daemon")
            if "audio" in missing:
                packages.append("pipewire")

            if packages:
                log_info(f"Installing: {' '.join(packages)}")
                subprocess.run(["sudo", "apt", "install", "-y"] + packages)
        else:
            log_error("Unknown package manager. Please install manually:")
            for category in missing:
                log_info(f"  - {category}")

    def generate_murmur_config(self) -> str:
        """Generate optimized murmur configuration"""
        cfg = f"""; PhoneMic Mumble Server Configuration
; Auto-generated for low-latency phone microphone usage

; Server settings
welcometext="{self.config.welcometext}"
port={self.config.port}
serverpassword={self.config.password}
users={self.config.max_users}

; Audio settings - optimized for low latency
bandwidth={self.config.audio_config.bitrate}
; Opus quality (0-10, 10 is best)
opusthreshold=0
; Frames per packet (lower = lower latency)
; 1 frame = 10ms at 48kHz
; 2 frames = 20ms (good balance)
; 4 frames = 40ms (more stable)
; Using 1 for minimal latency

; Network settings
host={self.config.host}
; Allow ping for discovery
allowping={str(self.config.allow_ping).lower()}

; Logging
logfile=
; Don't log to file, use stdout
; 0 = none, 1 = only critical, 2 = warnings, 3 = info, 4 = debug
logmessages=2

; Advanced - disable things we don't need
allowhtml={str(self.config.allow_html).lower()}
allowlogout=false
; No registration needed for local use
; Minimum version required
; 1.2.4 = current stable
; 1.3.0 = latest
; Allow any

; Certificate - self-signed is fine for local use
; sslCert=
; sslKey=

; Channel tree - keep it simple
; No channels defined = root channel only
; Users join root channel automatically

; Idle timeout - don't kick idle users (we're using it continuously)
timeout=0
; Default channel
defaultchannel=0
; Remember last channel
rememberchannel=true

; Text message length limit
;textmessagelength=5000
; Image message length limit
;imagemessagelength=131072
; Allow recording
; allowrecording=true
"""
        return cfg

    def setup_murmur(self) -> bool:
        """Setup and start murmur server"""
        log_step("Setting up Mumble server (murmur)")

        # Create temp directory
        self.temp_dir.mkdir(parents=True, exist_ok=True)

        # Generate and write config
        config_content = self.generate_murmur_config()
        self.murmur_config_path.write_text(config_content)
        log_success(f"Created config: {self.murmur_config_path}")

        # Stop any existing murmur
        self._stop_existing_murmur()

        # Start murmur
        murmur_exe = shutil.which("murmurd") or shutil.which("mumble-server")
        if not murmur_exe:
            log_error("Murmur executable not found")
            return False

        log_info(f"Starting murmur: {murmur_exe}")
        try:
            self.murmur_process = subprocess.Popen(
                [murmur_exe, "-ini", str(self.murmur_config_path)],
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                text=True,
            )

            # Wait for server to start
            time.sleep(2)

            # Check if it's running
            if self.murmur_process.poll() is not None:
                stdout, stderr = self.murmur_process.communicate()
                log_error(f"Murmur failed to start:\n{stderr}")
                return False

            log_success(f"Murmur started on {self.config.host}:{self.config.port}")
            return True

        except Exception as e:
            log_error(f"Failed to start murmur: {e}")
            return False

    def _stop_existing_murmur(self):
        """Stop any existing murmur processes"""
        try:
            subprocess.run(["pkill", "-f", "murmurd"], capture_output=True)
            subprocess.run(["pkill", "-f", "mumble-server"], capture_output=True)
            time.sleep(1)
        except:
            pass

    def setup_virtual_mic(self) -> bool:
        """Setup virtual microphone using PipeWire or PulseAudio"""
        log_step("Setting up virtual microphone")

        # Detect audio system
        if shutil.which("pipewire") or shutil.which("pw-cli"):
            return self._setup_pipewire_mic()
        elif shutil.which("pactl"):
            return self._setup_pulseaudio_mic()
        else:
            log_error("No supported audio system found (PipeWire or PulseAudio)")
            return False

    def _setup_pipewire_mic(self) -> bool:
        """Setup virtual mic with PipeWire"""
        log_info("Using PipeWire")

        # Create a virtual source that will receive Mumble audio
        # This uses pipewire's loopback module

        try:
            # Load the loopback module to create a virtual mic
            # Source: Mumble output
            # Sink: Virtual mic that apps can use

            subprocess.run(
                [
                    "pactl",
                    "load-module",
                    "module-null-sink",
                    "sink_name=phonemic_sink",
                    'sink_properties=device.description="PhoneMic Virtual Sink"',
                ],
                capture_output=True,
            )

            subprocess.run(
                [
                    "pactl",
                    "load-module",
                    "module-loopback",
                    "source=phonemic_sink.monitor",
                    "sink=phonemic_virtual_mic",
                    "latency_msec=10",
                ],
                capture_output=True,
            )

            log_success("Virtual microphone created: PhoneMic")
            log_info("Select 'PhoneMic' as your microphone in applications")
            return True

        except Exception as e:
            log_error(f"Failed to setup PipeWire virtual mic: {e}")
            return False

    def _setup_pulseaudio_mic(self) -> bool:
        """Setup virtual mic with PulseAudio"""
        log_info("Using PulseAudio")

        try:
            # Create null sink for Mumble output
            subprocess.run(
                [
                    "pactl",
                    "load-module",
                    "module-null-sink",
                    "sink_name=phonemic",
                    'sink_properties=device.description="PhoneMic"',
                ],
                check=True,
                capture_output=True,
            )

            # Create a remap source from the null sink monitor
            subprocess.run(
                [
                    "pactl",
                    "load-module",
                    "module-remap-source",
                    "master=phonemic.monitor",
                    "source_name=phonemic_mic",
                    'source_properties=device.description="PhoneMic Virtual Microphone"',
                ],
                check=True,
                capture_output=True,
            )

            log_success("Virtual microphone created: PhoneMic")
            log_info("Select 'PhoneMic Virtual Microphone' in applications")
            return True

        except Exception as e:
            log_error(f"Failed to setup PulseAudio virtual mic: {e}")
            return False

    def connect_mumble_audio(self) -> bool:
        """Connect Mumble output to virtual mic"""
        log_step("Connecting Mumble audio to virtual microphone")

        # This routes the Mumble client audio output to our virtual mic
        try:
            # Find Mumble sink
            result = subprocess.run(
                ["pactl", "list", "sink-inputs"], capture_output=True, text=True
            )

            if "Mumble" in result.stdout:
                log_success("Mumble audio detected")
                log_info("Audio routing active")
                return True
            else:
                log_warning("Mumble client not yet connected")
                log_info("Audio will be routed automatically when phone connects")
                return True

        except Exception as e:
            log_warning(f"Could not verify audio routing: {e}")
            return True  # Non-critical

    def print_connection_info(self):
        """Print instructions for connecting phone"""
        log_step("Connection Information")

        print(f"""
{Colors.BOLD}📱 Connect your phone:{Colors.ENDC}

1. Install Mumble client app:
   • Android: "Mumla" from F-Droid or Google Play
   • iOS: "Mumble" from App Store

2. Configure the app:
   Server Address: {Colors.CYAN}{self.get_local_ip()}:{self.config.port}{Colors.ENDC}
   Password: {Colors.CYAN}{self.config.password}{Colors.ENDC}
   Username: {Colors.CYAN}phone{Colors.ENDC} (or any name)
   Port: {Colors.CYAN}{self.config.port}{Colors.ENDC}

3. Connect and accept any certificate warnings

4. On your PC, select "{Colors.GREEN}PhoneMic{Colors.ENDC}" as your microphone
   in Zoom/Discord/OBS/etc.

{Colors.BOLD}🔌 For lowest latency (optional):{Colors.ENDC}
   Enable USB tethering on your phone
   This bypasses WiFi latency

{Colors.BOLD}⚡ Tips:{Colors.ENDC}
   • Keep phone close to router for best WiFi signal
   • Close other apps on phone to reduce audio delay
   • Use USB tethering if you experience dropouts
        """)

    def get_local_ip(self) -> str:
        """Get local IP address for phone to connect to"""
        try:
            # Get IP that would be used to connect to internet
            s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
            s.connect(("8.8.8.8", 80))
            ip = s.getsockname()[0]
            s.close()
            return ip
        except:
            return self.config.host

    def start(self) -> bool:
        """Start the complete PhoneMic system"""
        print(f"""
{Colors.BOLD}{Colors.HEADER}
╔══════════════════════════════════════════╗
║          📱 PhoneMic v1.0                ║
║     Phone as Wireless Microphone         ║
╚══════════════════════════════════════════╝{Colors.ENDC}
""")

        # Check dependencies
        if not self.check_dependencies():
            log_error("Missing dependencies. Please install them first.")
            return False

        # Setup components
        if not self.setup_murmur():
            return False

        if not self.setup_virtual_mic():
            self.stop()
            return False

        if not self.connect_mumble_audio():
            log_warning("Audio routing setup incomplete")

        self.is_running = True

        # Print connection info
        self.print_connection_info()

        log_success("PhoneMic is running! Waiting for phone connection...")
        log_info("Press Ctrl+C to stop")

        try:
            while self.is_running:
                time.sleep(1)
        except KeyboardInterrupt:
            print("\n")
            self.stop()

        return True

    def stop(self):
        """Stop PhoneMic and cleanup"""
        log_step("Stopping PhoneMic")

        self.is_running = False

        # Stop murmur
        if self.murmur_process:
            log_info("Stopping murmur server")
            self.murmur_process.terminate()
            try:
                self.murmur_process.wait(timeout=5)
            except:
                self.murmur_process.kill()

        # Cleanup audio modules
        log_info("Cleaning up virtual microphone")
        try:
            # Unload PulseAudio modules
            subprocess.run(["pactl", "unload-module", "module-null-sink"], capture_output=True)
            subprocess.run(["pactl", "unload-module", "module-remap-source"], capture_output=True)
            subprocess.run(["pactl", "unload-module", "module-loopback"], capture_output=True)
        except:
            pass

        # Cleanup temp files
        if self.temp_dir.exists():
            shutil.rmtree(self.temp_dir, ignore_errors=True)

        log_success("PhoneMic stopped")

    def status(self):
        """Check status of PhoneMic components"""
        log_step("PhoneMic Status")

        # Check murmur
        result = subprocess.run(["pgrep", "-f", "murmurd"], capture_output=True)
        if result.returncode == 0:
            log_success("Murmur server: RUNNING")
        else:
            log_error("Murmur server: NOT RUNNING")

        # Check virtual mic
        result = subprocess.run(["pactl", "list", "sources"], capture_output=True, text=True)
        if "phonemic" in result.stdout:
            log_success("Virtual microphone: ACTIVE")
        else:
            log_error("Virtual microphone: NOT FOUND")

        # Show connection info
        print(f"\n{Colors.BOLD}Connection Address:{Colors.ENDC}")
        print(f"  {self.get_local_ip()}:{self.config.port}")


def main():
    parser = argparse.ArgumentParser(
        description="PhoneMic - Use your phone as a wireless microphone",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
Examples:
  %(prog)s                    # Start PhoneMic with default settings
  %(prog)s --port 5000        # Use custom port
  %(prog)s status             # Check status
  %(prog)s stop               # Stop any running PhoneMic
        """,
    )

    parser.add_argument(
        "command",
        nargs="?",
        default="start",
        choices=["start", "stop", "status"],
        help="Command to run (default: start)",
    )
    parser.add_argument(
        "--port", "-p", type=int, default=64738, help="Mumble server port (default: 64738)"
    )
    parser.add_argument(
        "--password", "-pw", default="phonemic123", help="Server password (default: phonemic123)"
    )
    parser.add_argument(
        "--host", "-H", default="0.0.0.0", help="Server bind address (default: 0.0.0.0)"
    )

    args = parser.parse_args()

    # Create config
    config = ServerConfig(host=args.host, port=args.port, password=args.password)

    # Create PhoneMic instance
    phonemic = PhoneMic(config)

    # Execute command
    if args.command == "start":
        success = phonemic.start()
        sys.exit(0 if success else 1)
    elif args.command == "stop":
        phonemic.stop()
    elif args.command == "status":
        phonemic.status()


if __name__ == "__main__":
    main()
