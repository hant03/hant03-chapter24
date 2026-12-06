@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ==============================================
echo   Day website Queen Chapter 24 len GitHub
echo ==============================================
echo.

where git >nul 2>nul
if errorlevel 1 (
  echo Chua cai Git. Tai tai: https://git-scm.com/download/win  roi chay lai file nay.
  pause
  exit /b
)

for /f "delims=" %%i in ('git config --global user.name') do set GN=%%i
if not defined GN (
  set /p GN=Nhap ten GitHub cua ban:
  call git config --global user.name "%%GN%%"
)
for /f "delims=" %%i in ('git config --global user.email') do set GE=%%i
if not defined GE (
  set /p GE=Nhap email dang ky GitHub:
  call git config --global user.email "%%GE%%"
)

echo.
set /p REPO=Dan link repo GitHub (vd https://github.com/ten-ban/chapter24.git):
if "%REPO%"=="" (
  echo Chua co link repo.
  pause
  exit /b
)

if not exist ".git" git init
git add .
git commit -m "Queen Chapter 24 - website sinh nhat Thuy Ha"
git branch -M main
git remote remove origin 2>nul
git remote add origin %REPO%
git push -u origin main

echo.
echo Xong! Vao repo tren GitHub ^> Settings ^> Pages ^> Branch: main ^> Save
echo Vai phut sau website se co link dang https://ten-ban.github.io/ten-repo/
pause
