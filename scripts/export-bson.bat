@echo off
REM Export MongoDB database in BSON format using mongodump
REM This creates a db_backup folder with BSON files

echo ========================================
echo MongoDB BSON Export (mongodump)
echo ========================================
echo.

REM Set database name
set DB_NAME=bulk_user_management
set OUTPUT_DIR=db_backup

echo Database: %DB_NAME%
echo Output Directory: %OUTPUT_DIR%
echo.

REM Run mongodump
mongodump --db=%DB_NAME% --out=%OUTPUT_DIR%

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo ✓ BSON Export Successful!
    echo ========================================
    echo Location: %OUTPUT_DIR%\%DB_NAME%
    echo.
) else (
    echo.
    echo ========================================
    echo ✗ Export Failed!
    echo ========================================
    echo Make sure MongoDB is running and mongodump is installed
    echo.
)

pause

