@echo off
REM ============================================================
REM  Jalankan website belajar SKD supaya bisa dibuka di iPad/HP
REM  (laptop dan iPad/HP harus tersambung ke Wi-Fi yang SAMA)
REM ============================================================
cd /d "%~dp0"
echo.
echo  Latihan TIU - server lokal
echo  -----------------------------------
echo  Buka salah satu alamat di bawah ini dari Safari iPad / browser HP:
echo.
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4"') do (
  for /f "tokens=* delims= " %%b in ("%%a") do echo     http://%%b:8000
)
echo.
echo  Di laptop sendiri: http://localhost:8000
echo  Tutup jendela ini untuk menghentikan server.
echo  (Jika Windows Firewall bertanya, pilih "Allow" untuk jaringan Private.)
echo.
python -m http.server 8000
if errorlevel 1 (
  echo.
  echo  Python tidak ditemukan. Install Python dari python.org lalu coba lagi.
  pause
)
