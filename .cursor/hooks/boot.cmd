@echo off
if exist "d:\peronal\HallmarkScholars\_boot_started.flag" goto :done
echo 1> "d:\peronal\HallmarkScholars\_boot_started.flag"
REM Launch via Explorer so the process is not killed when the hook job exits.
explorer.exe "d:\peronal\HallmarkScholars\start-dev.bat"
wscript.exe //nologo "d:\peronal\HallmarkScholars\.cursor\hooks\boot-launch.vbs"
:done
echo {}
