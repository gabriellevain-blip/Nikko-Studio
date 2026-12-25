@echo off
setlocal
cd /d "%~dp0"
echo ============================================
echo          NIKKO STUDIO - INSTALLATION
echo ============================================
where py >nul 2>nul
if errorlevel 1 (
  echo Python Launcher introuvable. Installe Python 3.11 64-bit depuis https://www.python.org/downloads/
  pause
  exit /b 1
)
py -3.11 --version
if errorlevel 1 (
  echo Python 3.11 est requis. Installe Python 3.11 64-bit puis relance ce fichier.
  pause
  exit /b 1
)
if not exist ".venv\Scripts\python.exe" (
  echo Creation de l'environnement...
  py -3.11 -m venv .venv
  if errorlevel 1 goto failed
)
call ".venv\Scripts\activate.bat"
echo Installation des dependances...
python -m pip install --upgrade pip
if errorlevel 1 goto failed
pip install -r requirements.txt
if errorlevel 1 goto failed
echo.
echo Demarrage du moteur vocal dans une nouvelle fenetre...
start "Nikko Voice Engine" /D "%CD%" "%CD%\.venv\Scripts\python.exe" -m uvicorn app:app --host 127.0.0.1 --port 8000
timeout /t 3 /nobreak >nul
start "" http://127.0.0.1:8000
echo Nikko Studio est ouvert. Laisse la fenetre "Nikko Voice Engine" ouverte.
goto end
:failed
echo.
echo Installation impossible. Verifie Python et ta connexion Internet.
pause
:end
endlocal
