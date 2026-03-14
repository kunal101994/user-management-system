@echo off
REM Export MongoDB users collection in JSON format using mongoexport
REM This creates a users.json file

echo ========================================
echo MongoDB JSON Export (mongoexport)
echo ========================================
echo.

REM Set database and collection names
set DB_NAME=bulk_user_management
set COLLECTION=users
set OUTPUT_FILE=users.json

echo Database: %DB_NAME%
echo Collection: %COLLECTION%
echo Output File: %OUTPUT_FILE%
echo.

REM Run mongoexport
mongoexport --db=%DB_NAME% --collection=%COLLECTION% --out=%OUTPUT_FILE% --jsonArray --pretty

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo ✓ JSON Export Successful!
    echo ========================================
    echo Location: %OUTPUT_FILE%
    echo.
) else (
    echo.
    echo ========================================
    echo ✗ Export Failed!
    echo ========================================
    echo Make sure MongoDB is running and mongoexport is installed
    echo.
)

pause

