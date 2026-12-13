@echo off
rem Pont d'auto-tracking WillxTracker <-> Longshot. Garde cette fenetre ouverte pendant que tu joues.
rem  Test sans jeu :  Lancer-AutoTracking.bat --demo
rem  Autre pipe    :  Lancer-AutoTracking.bat --pipe monpipe
cd /d "%~dp0"
python autotrack_bridge.py %*
if errorlevel 1 py -3 autotrack_bridge.py %*
pause
