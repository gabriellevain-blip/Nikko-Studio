@echo off
setlocal
cd /d "%~dp0"
title Nikko Studio - moteur vocal
echo ============================================
echo          NIKKO STUDIO - MOTEUR VOCAL
echo ============================================
where py >nul 2>nul
if errorlevel 1 (
  echo Python 3.11 est necessaire.
  echo Installe Python 3.11 64 bits depuis https://www.python.org/downloads/
  echo Coche "Add Python to PATH" pendant l'installation.
  pause
  exit /b 1
)
py -3.11 --version
if errorlevel 1 (
  echo Python 3.11 est necessaire. Installe-le puis relance ce fichier.
  pause
  exit /b 1
)
if not exist ".venv\Scripts\python.exe" (
  echo Creation de l'environnement...
  py -3.11 -m venv .venv
  if errorlevel 1 goto failed
)
call ".venv\Scripts\activate.bat"
echo.
echo Installation / verification des composants vocaux...
python -m pip install --upgrade pip setuptools
if errorlevel 1 goto failed
pip install -r requirements.txt
if errorlevel 1 goto failed
echo.
echo Le moteur demarre. Le modele VoxCPM2 sera telecharge au premier essai.
echo Cette fenetre doit rester ouverte pendant l'utilisation.
start "" cmd /c "timeout /t 3 /nobreak >nul & start http://127.0.0.1:8000"
python -m uvicorn app:app --host 127.0.0.1 --port 8000
goto end
:failed
echo.
echo L'installation a echoue. Copie le message ci-dessus pour que je puisse corriger.
pause
:end
endlocal
