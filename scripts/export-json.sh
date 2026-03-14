#!/bin/bash
# Export MongoDB users collection in JSON format using mongoexport
# This creates a users.json file

echo "========================================"
echo "MongoDB JSON Export (mongoexport)"
echo "========================================"
echo ""

# Set database and collection names
DB_NAME="bulk_user_management"
COLLECTION="users"
OUTPUT_FILE="users.json"

echo "Database: $DB_NAME"
echo "Collection: $COLLECTION"
echo "Output File: $OUTPUT_FILE"
echo ""

# Run mongoexport
mongoexport --db=$DB_NAME --collection=$COLLECTION --out=$OUTPUT_FILE --jsonArray --pretty

if [ $? -eq 0 ]; then
    echo ""
    echo "========================================"
    echo "✓ JSON Export Successful!"
    echo "========================================"
    echo "Location: $OUTPUT_FILE"
    echo ""
else
    echo ""
    echo "========================================"
    echo "✗ Export Failed!"
    echo "========================================"
    echo "Make sure MongoDB is running and mongoexport is installed"
    echo ""
fi

