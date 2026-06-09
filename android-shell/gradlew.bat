@echo off
where gradle >nul 2>nul
if %errorlevel% neq 0 (
  echo gradle is not installed. Install Gradle or generate wrapper files.
  exit /b 1
)
gradle %*
