@echo off
setlocal
cd /d "%~dp0"
echo ViralScope AI - private session. Close this window to stop the server.
echo The comparison sends two sample posts to OpenAI only after you click Run.
powershell.exe -NoProfile -Command "$s=Read-Host 'Enter your OpenAI API key (masked)' -AsSecureString; if($s.Length -gt 0){[System.Net.NetworkCredential]::new('', $s).Password | node .\session.mjs}"
pause
