#!/bin/bash
# Export MongoDB database in BSON format using mongodump
# This creates a db_backup folder with BSON files

echo "========================================"
echo "MongoDB BSON Export (mongodump)"
echo "========================================"
echo ""

# Set database name
DB_NAME="bulk_user_management"
OUTPUT_DIR="db_backup"

echo "Database: $DB_NAME"
echo "Output Directory: $OUTPUT_DIR"
echo ""

# Run mongodump
mongodump --db=$DB_NAME --out=$OUTPUT_DIR

if [ $? -eq 0 ]; then
    echo ""
    echo "========================================"
    echo "✓ BSON Export Successful!"
    echo "========================================"
    echo "Location: $OUTPUT_DIR/$DB_NAME"
    echo ""
else
    echo ""
    echo "========================================"
    echo "✗ Export Failed!"
    echo "========================================"
    echo "Make sure MongoDB is running and mongodump is installed"
    echo ""
fi

