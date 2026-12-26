@echo off
rem rk.cmd <tool> [args]  -  Windows runner (cmd / PowerShell: rk tts ep01  or  .\rk tts ep01). Same as ./rk on macOS/Linux.
cd /d "%~dp0"
set "PYTHONUTF8=1"
set "PYTHONIOENCODING=utf-8"
if "%~1"=="" (for %%f in (tools\*.py) do @echo %%~nf) & exit /b 0
set "T=%~1"
shift
set "A="
:loop
if "%~1"=="" goto run
set A=%A% %1
shift
goto loop
:run
uv run -q python "tools\%T%.py"%A%
