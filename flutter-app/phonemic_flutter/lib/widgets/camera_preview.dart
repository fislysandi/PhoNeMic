import 'package:flutter/material.dart';

/// Camera preview panel shown on the home screen.
///
/// Displays a live camera feed when active, or a placeholder when idle.
/// Uses miniav_flutter MiniCamera for capture on supported platforms.
class CameraPreviewCard extends StatelessWidget {
  final bool isActive;
  final bool isStreaming;
  final String? deviceName;
  final VoidCallback? onToggle;
  final Widget? previewWidget;

  const CameraPreviewCard({
    super.key,
    this.isActive = false,
    this.isStreaming = false,
    this.deviceName,
    this.onToggle,
    this.previewWidget,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Header row
            Row(
              children: [
                Icon(
                  Icons.videocam,
                  color: isStreaming ? Colors.green : Colors.pink,
                  size: 20,
                ),
                const SizedBox(width: 8),
                Text(
                  'Camera',
                  style: TextStyle(
                    fontWeight: FontWeight.bold,
                    color: isStreaming ? Colors.green : null,
                  ),
                ),
                if (isStreaming) ...[
                  const SizedBox(width: 8),
                  Container(
                    padding: const EdgeInsets.symmetric(
                      horizontal: 8,
                      vertical: 2,
                    ),
                    decoration: BoxDecoration(
                      color: Colors.green.withValues(alpha: 0.2),
                      borderRadius: BorderRadius.circular(12),
                    ),
                    child: const Text(
                      'CAM',
                      style: TextStyle(
                        color: Colors.green,
                        fontSize: 11,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                  ),
                ],
                const Spacer(),
                Switch(
                  value: isActive,
                  onChanged: (_) => onToggle?.call(),
                  activeTrackColor: Colors.pink.withValues(alpha: 0.5),
                  activeThumbColor: Colors.pink,
                ),
              ],
            ),
            const SizedBox(height: 12),

            // Preview area
            AspectRatio(
              aspectRatio: 16 / 9,
              child: Container(
                decoration: BoxDecoration(
                  color: const Color(0xFF1E1E2E),
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(
                    color: isStreaming
                        ? Colors.green.withValues(alpha: 0.3)
                        : Colors.grey.withValues(alpha: 0.1),
                  ),
                ),
                clipBehavior: Clip.antiAlias,
                child: _buildPreviewContent(context, theme),
              ),
            ),

            // Device name
            if (deviceName != null) ...[
              const SizedBox(height: 8),
              Text(
                deviceName!,
                style: TextStyle(
                  color: Colors.grey[400],
                  fontSize: 12,
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }

  Widget _buildPreviewContent(BuildContext context, ThemeData theme) {
    if (isActive && previewWidget != null) {
      return previewWidget!;
    }

    if (isActive) {
      return Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            SizedBox(
              width: 24,
              height: 24,
              child: CircularProgressIndicator(
                strokeWidth: 2,
                color: Colors.pink,
              ),
            ),
            const SizedBox(height: 8),
            Text(
              'Starting camera...',
              style: TextStyle(color: Colors.grey[500], fontSize: 12),
            ),
          ],
        ),
      );
    }

    return Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Icon(Icons.videocam_off, color: Colors.grey[700], size: 40),
          const SizedBox(height: 8),
          Text(
            'Camera not active',
            style: TextStyle(color: Colors.grey[600], fontSize: 13),
          ),
          Text(
            'Toggle switch to start',
            style: TextStyle(color: Colors.grey[700], fontSize: 11),
          ),
        ],
      ),
    );
  }
}
