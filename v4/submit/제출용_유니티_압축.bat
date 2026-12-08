@echo off
chcp 65001 > nul
rem ASHEN THRONE 유니티 프로젝트 제출용 압축 (Library 등 용량 큰 폴더 제외)
set SRC=C:\Users\USER\Documents\GitHub\YB_S
set OUT=%USERPROFILE%\Desktop\ASHEN_THRONE_UnityProject_김영빈.zip
echo Unity 를 먼저 종료하세요. 압축을 시작합니다...
cd /d "%SRC%\.."
tar -a -c -f "%OUT%" --exclude=YB_S/Library --exclude=YB_S/Temp --exclude=YB_S/obj --exclude=YB_S/Logs --exclude=YB_S/UserSettings --exclude=YB_S/Recordings --exclude=YB_S/.git --exclude=YB_S/*.tar --exclude=YB_S/*.zip --exclude=YB_S/*.bak YB_S
echo.
echo 완료: %OUT%
pause
