/**
 * Utility to generate sample user data for testing bulk operations
 * Usage: node utils/generateSampleData.js [count]
 */

const fs = require('fs');
const path = require('path');

// Generate random data helpers
const firstNames = ['John', 'Jane', 'Michael', 'Sarah', 'David', 'Emily', 'Robert', 'Lisa', 'James', 'Mary', 'William', 'Patricia', 'Richard', 'Jennifer', 'Thomas', 'Linda'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas'];
const domains = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'example.com'];
const deviceTypes = ['Mobile', 'Desktop'];
const osTypes = ['Android', 'iOS', 'Windows', 'macOS'];
const kycStatuses = ['Pending', 'Approved', 'Rejected'];

function getRandomElement(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function generateRandomPhone() {
  return '+' + Math.floor(1000000000 + Math.random() * 9000000000);
}

function generateRandomIP() {
  return `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
}

function generateUser(index) {
  const firstName = getRandomElement(firstNames);
  const lastName = getRandomElement(lastNames);
  const fullName = `${firstName} ${lastName}`;
  const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${index}@${getRandomElement(domains)}`;
  const phone = generateRandomPhone();
  
  return {
    fullName,
    email,
    phone,
    walletBalance: Math.floor(Math.random() * 10000),
    isBlocked: Math.random() > 0.9, // 10% blocked
    kycStatus: getRandomElement(kycStatuses),
    deviceInfo: {
      ipAddress: generateRandomIP(),
      deviceType: getRandomElement(deviceTypes),
      os: getRandomElement(osTypes)
    }
  };
}

function generateSampleData(count = 5000) {
  console.log(`Generating ${count} sample users...`);
  
  const users = [];
  for (let i = 1; i <= count; i++) {
    users.push(generateUser(i));
    
    if (i % 1000 === 0) {
      console.log(`Generated ${i} users...`);
    }
  }
  
  return users;
}

// Main execution
const count = parseInt(process.argv[2]) || 5000;
const users = generateSampleData(count);

// Save to file
const outputPath = path.join(__dirname, '..', 'sample-data.json');
fs.writeFileSync(outputPath, JSON.stringify(users, null, 2));

console.log(`\n✓ Successfully generated ${count} users`);
console.log(`📁 Saved to: ${outputPath}`);
console.log(`📊 File size: ${(fs.statSync(outputPath).size / 1024 / 1024).toFixed(2)} MB`);

