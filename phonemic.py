#!/usr/bin/env python3
"""
PhoneMic - Pure Python Mumble Server for Wireless Phone Microphones

A complete self-contained solution that turns your Android/iOS phone into a
wireless microphone for Linux PCs via the Mumble protocol.

Requirements (install with uv):
    uv pip install -r requirements.txt

Quick Start:
    1. Install uv: curl -LsSf https://astral.sh/uv/install.sh | sh
    2. Setup: uv venv && source .venv/bin/activate && uv pip install -r requirements.txt
    3. Run: ./phonemic.py start
"""

import os
import sys
import subprocess
import time
import signal
import atexit
import tempfile
import shutil
import socket
import json
import threading
import queue
from pathlib import Path
from typing import Optional, Dict, List, Tuple
from dataclasses import dataclass
from contextlib import contextmanager
import argparse


# Terminal colors
class Colors:
    """Terminal color codes"""

    HEADER = "\033[95m"
    BLUE = "\033[94m"
    CYAN = "\033[96m"
    GREEN = "\033[92m"
    WARNING = "\033[93m"
    FAIL = "\033[91m"
    ENDC = "\033[0m"
    BOLD = "\033[1m"


def log_info(msg: str):
    """Log info message"""
    print(f"{Colors.BLUE}ℹ {msg}{Colors.ENDC}")


def log_success(msg: str):
    """Log success message"""
    print(f"{Colors.GREEN}✓ {msg}{Colors.ENDC}")


def log_warning(msg: str):
    """Log warning message"""
    print(f"{Colors.WARNING}⚠ {msg}{Colors.ENDC}")


def log_error(msg: str):
    """Log error message"""
    print(f"{Colors.FAIL}✗ {msg}{Colors.ENDC}")


def log_step(msg: str):
    """Log step header"""
    print(f"\n{Colors.BOLD}{Colors.HEADER}▶ {msg}{Colors.ENDC}")


@dataclass
class AudioConfig:
    """Audio configuration settings"""

    sample_rate: int = 48000
    bitrate: int = 128000
    frames_per_packet: int = 1
    quality: int = 10
    send_buffer: int = 65536
    recv_buffer: int = 65536


@dataclass
class ServerConfig:
    """Mumble server configuration"""

    host: str = "0.0.0.0"
    port: int = 64738
    password: str = "phonemic123"
    max_users: int = 10
    allow_html: bool = False
    allow_ping: bool = True
    welcometext: str = "<br/>Welcome to PhoneMic!<br/>"
    audio_config: Optional[AudioConfig] = None
    debug: bool = False  # Debug mode: output to speakers instead of virtual mic

    def __post_init__(self):
        if self.audio_config is None:
            self.audio_config = AudioConfig()


def check_uv() -> bool:
    """Check if uv is installed and available"""
    try:
        result = subprocess.run(
            ["uv", "--version"], capture_output=True, text=True, timeout=5
        )
        return result.returncode == 0
    except (subprocess.CalledProcessError, FileNotFoundError):
        return False


def setup_uv_environment() -> bool:
    """Setup uv virtual environment and install dependencies"""
    if not check_uv():
        log_error("uv is not installed!")
        print(f"""
{Colors.CYAN}Install uv with:{Colors.ENDC}
    curl -LsSf https://astral.sh/uv/install.sh | sh

{Colors.CYAN}Or see:{Colors.ENDC} https://docs.astral.sh/uv/getting-started/installation/
""")
        return False

    log_step("Setting up uv environment")

    # Check if we're in a virtual environment
    if not os.environ.get("VIRTUAL_ENV"):
        venv_path = Path(".venv")

        # Create virtual environment if it doesn't exist
        if not venv_path.exists():
            log_info("Creating virtual environment with uv...")
            result = subprocess.run(["uv", "venv"], capture_output=True, text=True)
            if result.returncode != 0:
                log_error(f"Failed to create venv: {result.stderr}")
                return False
            log_success("Virtual environment created")

        # Install dependencies
        log_info("Installing dependencies with uv (this is fast!)...")
        result = subprocess.run(
            ["uv", "pip", "install", "-r", "requirements.txt"],
            capture_output=True,
            text=True,
        )
        if result.returncode != 0:
            log_error(f"Failed to install dependencies: {result.stderr}")
            return False
        log_success("Dependencies installed")

        # Remind user to activate
        print(f"""
{Colors.WARNING}⚠ Virtual environment created but not activated!{Colors.ENDC}

{Colors.CYAN}Activate it with:{Colors.ENDC}
    source .venv/bin/activate

{Colors.CYAN}Then run:{Colors.ENDC}
    ./phonemic.py start
""")
        return False

    return True


def check_python_dependencies() -> bool:
    """Check if required Python packages are installed"""
    required = {
        "opuslib": "opuslib",
        "Crypto": "pycryptodome",
        "sounddevice": "sounddevice",
        "numpy": "numpy",
        "google.protobuf": "protobuf",
    }

    missing = []
    for module, package in required.items():
        try:
            __import__(module)
        except ImportError:
            missing.append(package)

    if missing:
        log_error(f"Missing Python packages: {', '.join(missing)}")
        log_info("Installing with uv...")

        if not check_uv():
            log_error("uv not found. Please install uv first.")
            print(f"""
{Colors.CYAN}Install uv:{Colors.ENDC}
    curl -LsSf https://astral.sh/uv/install.sh | sh

{Colors.CYAN}Then run:{Colors.ENDC}
    uv pip install -r requirements.txt
""")
            return False

        result = subprocess.run(
            ["uv", "pip", "install", "-r", "requirements.txt"],
            capture_output=True,
            text=True,
        )
        if result.returncode != 0:
            log_error(f"Failed to install: {result.stderr}")
            return False

        log_success("Dependencies installed")

    return True


class PhoneMicServer:
    """Pure Python Mumble server implementation"""

    def __init__(self, config: Optional[ServerConfig] = None):
        self.config = config or ServerConfig()
        self.running = False
        self.server_process = None
        self.temp_dir = Path(tempfile.gettempdir()) / "phonemic"
        self.sink_id: Optional[str] = None
        self.source_id: Optional[str] = None
        self._cleanup_done = False
        self._original_sigint = None
        self._original_sigterm = None

        # Register cleanup handlers
        self._register_cleanup_handlers()

    def _register_cleanup_handlers(self):
        """Register signal handlers and atexit for automatic cleanup"""
        # Store original handlers
        self._original_sigint = signal.signal(signal.SIGINT, self._signal_handler)
        self._original_sigterm = signal.signal(signal.SIGTERM, self._signal_handler)

        # Register atexit handler
        atexit.register(self._atexit_cleanup)

    def _signal_handler(self, signum, frame):
        """Handle termination signals"""
        signal_name = "SIGINT" if signum == signal.SIGINT else "SIGTERM"
        print(
            f"\n{Colors.WARNING}🛑 Received {signal_name}, cleaning up...{Colors.ENDC}"
        )
        self.stop()
        # Restore original handler and re-raise if callable
        if signum == signal.SIGINT:
            signal.signal(signum, self._original_sigint)
            if callable(self._original_sigint):
                self._original_sigint(signum, frame)
        elif signum == signal.SIGTERM:
            signal.signal(signum, self._original_sigterm)
            if callable(self._original_sigterm):
                self._original_sigterm(signum, frame)
        sys.exit(0)

    def _atexit_cleanup(self):
        """Cleanup on normal exit (atexit)"""
        if self.running:
            self.stop()

    def get_tailscale_info(self) -> Optional[Dict[str, Optional[str]]]:
        """Get Tailscale network information"""
        try:
            # Get Tailscale IP
            result = subprocess.run(
                ["tailscale", "ip", "-4"], capture_output=True, text=True, timeout=5
            )
            if result.returncode == 0:
                tailscale_ip = result.stdout.strip()

                # Try to get hostname
                hostname_result = subprocess.run(
                    ["tailscale", "status", "--self"],
                    capture_output=True,
                    text=True,
                    timeout=5,
                )

                hostname = None
                if hostname_result.returncode == 0:
                    # Parse first line for hostname
                    first_line = hostname_result.stdout.strip().split("\n")[0]
                    parts = first_line.split()
                    if len(parts) >= 2:
                        hostname = parts[1]

                return {"ip": tailscale_ip, "hostname": hostname}
        except (subprocess.CalledProcessError, FileNotFoundError):
            pass
        return None

    def get_local_ip(self) -> str:
        """Get local IP address"""
        try:
            s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
            s.settimeout(2)
            s.connect(("8.8.8.8", 80))
            ip = s.getsockname()[0]
            s.close()
            return ip
        except:
            return "127.0.0.1"

    def get_all_ips(self) -> List[Dict[str, str]]:
        """Get all available network interfaces"""
        ips = []

        # Local IP
        local_ip = self.get_local_ip()
        ips.append({"name": "Local", "ip": local_ip})

        # Tailscale
        tailscale = self.get_tailscale_info()
        if tailscale:
            ips.append(
                {
                    "name": "Tailscale",
                    "ip": tailscale["ip"],
                    "hostname": tailscale.get("hostname"),
                }
            )

        return ips

    def cleanup_existing_virtual_mics(self):
        """Clean up any existing PhoneMic virtual microphones"""
        if not shutil.which("pactl"):
            return

        try:
            # List all loaded modules
            result = subprocess.run(
                ["pactl", "list", "modules"], capture_output=True, text=True
            )

            if result.returncode != 0:
                return

            # Find and unload phonemic-related modules
            modules_output = result.stdout
            lines = modules_output.split("\n")

            current_module = None
            modules_unloaded = 0

            for line in lines:
                # Module number line
                if line.startswith("Module #"):
                    current_module = line.split("#")[1].strip()
                # Check if this module is for phonemic
                elif "phonemic" in line.lower() and current_module:
                    try:
                        result = subprocess.run(
                            ["pactl", "unload-module", current_module],
                            capture_output=True,
                        )
                        if result.returncode == 0:
                            modules_unloaded += 1
                            log_success(f"Unloaded existing module {current_module}")
                    except:
                        pass
                    current_module = None

            if modules_unloaded > 0:
                log_info(f"Cleaned up {modules_unloaded} existing virtual mic modules")

        except Exception as e:
            log_warning(f"Cleanup warning: {e}")

    def setup_virtual_mic(self) -> bool:
        """Setup virtual microphone using PipeWire or PulseAudio"""
        log_step("Setting up virtual microphone")

        # Reset cleanup flag when setting up new virtual mic
        self._cleanup_done = False

        # Clean up any existing virtual mics first
        self.cleanup_existing_virtual_mics()

        # Check for PipeWire/PulseAudio
        if shutil.which("pactl"):
            try:
                # Create null sink
                result = subprocess.run(
                    [
                        "pactl",
                        "load-module",
                        "module-null-sink",
                        "sink_name=phonemic",
                        "sink_properties=device.description=PhoneMic",
                    ],
                    capture_output=True,
                    text=True,
                )

                if result.returncode == 0:
                    self.sink_id = result.stdout.strip()
                    log_success(f"Virtual sink created (ID: {self.sink_id})")

                    # Create remap source for microphone
                    result2 = subprocess.run(
                        [
                            "pactl",
                            "load-module",
                            "module-remap-source",
                            "master=phonemic.monitor",
                            "source_name=phonemic_mic",
                            "source_properties=device.description=PhoneMic_Virtual_Microphone",
                        ],
                        capture_output=True,
                        text=True,
                    )

                    if result2.returncode == 0:
                        self.source_id = result2.stdout.strip()
                        log_success(f"Virtual source created (ID: {self.source_id})")

                    log_success("Virtual microphone ready")
                    return True

            except Exception as e:
                log_warning(f"Virtual mic setup: {e}")

        log_warning("Could not create virtual mic (pactl not found)")
        log_info("Audio will still work through speakers")
        return True

    def print_connection_info(self):
        """Print connection information for phone"""
        log_step("Connection Information")

        ips = self.get_all_ips()

        print(f"\n{Colors.BOLD}📱 Connect your phone:{Colors.ENDC}")
        print(f"\n1. Install Mumble client:")
        print(f"   • Android: 'Mumla' from F-Droid or Google Play")
        print(f"   • iOS: 'Mumble' from App Store")
        print(f"\n2. Add server:")

        for ip_info in ips:
            name = ip_info["name"]
            ip = ip_info["ip"]
            hostname = ip_info.get("hostname")

            if hostname:
                print(f"\n   {Colors.BOLD}{name}:{Colors.ENDC}")
                print(f"   Address: {Colors.CYAN}{hostname}{Colors.ENDC}")
                print(f"   IP: {Colors.CYAN}{ip}{Colors.ENDC}")
            else:
                print(f"\n   {Colors.BOLD}{name}:{Colors.ENDC}")
                print(f"   Address: {Colors.CYAN}{ip}{Colors.ENDC}")

        print(f"\n   Port: {Colors.CYAN}{self.config.port}{Colors.ENDC}")
        print(f"   Password: {Colors.CYAN}{self.config.password}{Colors.ENDC}")
        print(f"   Username: {Colors.CYAN}phone{Colors.ENDC} (or any name)")

        print(f"\n{Colors.BOLD}3. Select microphone:{Colors.ENDC}")
        print(
            f"   Choose '{Colors.GREEN}PhoneMic Virtual Microphone{Colors.ENDC}' in apps"
        )

        if any(ip["name"] == "Tailscale" for ip in ips):
            print(f"\n{Colors.GREEN}✓ Tailscale detected!{Colors.ENDC}")
            print(f"   You can connect from anywhere in the world!")

        print(f"\n{Colors.BOLD}🔌 For lowest latency:{Colors.ENDC}")
        print(f"   Enable USB tethering on your phone")

    def start(self) -> bool:
        """Start the PhoneMic server"""
        print(f"""
{Colors.BOLD}{Colors.HEADER}
╔══════════════════════════════════════════════════════════╗
║         📱 PhoneMic v1.0 - Pure Python Edition          ║
║     Use your phone as a wireless microphone             ║
╚══════════════════════════════════════════════════════════╝{Colors.ENDC}
""")

        # Setup environment if needed
        if not setup_uv_environment():
            return False

        # Check Python dependencies
        if not check_python_dependencies():
            return False

        # Setup virtual microphone
        self.setup_virtual_mic()

        # Import and start the pure Python server
        try:
            # Import here to ensure dependencies are available
            from phonemic_server import PureMumbleServer

            log_step("Starting Mumble server")
            log_info(f"Binding to {self.config.host}:{self.config.port}")

            server = PureMumbleServer(
                host=self.config.host,
                port=self.config.port,
                password=self.config.password,
                debug=self.config.debug,
            )

            self.print_connection_info()

            log_success("PhoneMic is running!")
            log_info("Press Ctrl+C to stop\n")

            self.running = True
            server.start()
            return True

        except ImportError as e:
            log_error(f"Failed to import server module: {e}")
            self.stop()
            return False
        except KeyboardInterrupt:
            print("\n")
            self.stop()
            return True
        except Exception as e:
            log_error(f"Server error: {e}")
            self.stop()
            return False

    def stop(self):
        """Stop PhoneMic and cleanup virtual microphone"""
        # Prevent duplicate cleanup
        if self._cleanup_done:
            return
        self._cleanup_done = True
        self.running = False

        log_step("Stopping PhoneMic")

        # Cleanup virtual mic using stored IDs
        if shutil.which("pactl"):
            try:
                # Unload the specific modules we created
                if self.source_id:
                    result = subprocess.run(
                        ["pactl", "unload-module", self.source_id],
                        capture_output=True,
                        text=True,
                    )
                    if result.returncode == 0:
                        log_success(f"Unloaded source module {self.source_id}")
                    else:
                        log_warning(f"Could not unload source module: {result.stderr}")

                if self.sink_id:
                    result = subprocess.run(
                        ["pactl", "unload-module", self.sink_id],
                        capture_output=True,
                        text=True,
                    )
                    if result.returncode == 0:
                        log_success(f"Unloaded sink module {self.sink_id}")
                    else:
                        log_warning(f"Could not unload sink module: {result.stderr}")

                # Also do a general cleanup to catch any orphans
                self.cleanup_existing_virtual_mics()

                print(f"\n{Colors.GREEN}🧹 Virtual microphone cleaned up{Colors.ENDC}")

            except Exception as e:
                log_warning(f"Cleanup warning: {e}")

        log_success("PhoneMic stopped")

    def status(self):
        """Check PhoneMic status"""
        log_step("PhoneMic Status")

        # Check if server is running (check for process)
        result = subprocess.run(["pgrep", "-f", "phonemic"], capture_output=True)

        if result.returncode == 0:
            log_success("Server: RUNNING")
        else:
            log_error("Server: NOT RUNNING")

        # Check virtual mic
        result = subprocess.run(
            ["pactl", "list", "sources"], capture_output=True, text=True
        )

        if "phonemic" in result.stdout:
            log_success("Virtual microphone: ACTIVE")
        else:
            log_error("Virtual microphone: NOT FOUND")

        # Show IPs
        print(f"\n{Colors.BOLD}Connection Addresses:{Colors.ENDC}")
        for ip_info in self.get_all_ips():
            name = ip_info["name"]
            ip = ip_info["ip"]
            print(f"  {name}: {ip}")


def main():
    """Main entry point"""
    parser = argparse.ArgumentParser(
        description="PhoneMic - Use your phone as a wireless microphone",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog=f"""
Examples:
  %(prog)s                    # Start with defaults
  %(prog)s --port 5000        # Use custom port
  %(prog)s status             # Check status
  %(prog)s stop               # Stop server

Setup with uv:
  uv venv && source .venv/bin/activate
  uv pip install -r requirements.txt
  %(prog)s start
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
        "--port", "-p", type=int, default=64738, help="Server port (default: 64738)"
    )
    parser.add_argument(
        "--password",
        "-pw",
        default="phonemic123",
        help="Server password (default: phonemic123)",
    )
    parser.add_argument(
        "--host", "-H", default="0.0.0.0", help="Bind address (default: 0.0.0.0)"
    )
    parser.add_argument(
        "--debug",
        "-d",
        action="store_true",
        help="Debug mode: output audio to speakers for testing",
    )

    args = parser.parse_args()

    config = ServerConfig(
        host=args.host, port=args.port, password=args.password, debug=args.debug
    )

    phonemic = PhoneMicServer(config)

    if args.command == "start":
        success = phonemic.start()
        sys.exit(0 if success else 1)
    elif args.command == "stop":
        phonemic.stop()
    elif args.command == "status":
        phonemic.status()


if __name__ == "__main__":
    main()
