@echo off
cd /d "%~dp0"
echo ====================================================
echo   DimaEnergy Sfax - Lancement du Prototype Complet
echo   http://127.0.0.1:5000
echo ====================================================
start "" http://127.0.0.1:5000
python app.py
pause
