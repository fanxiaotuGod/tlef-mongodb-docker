// MongoDB initialization script
// This script creates the application database and user

print('Creating TLEF-CREATE database and user...');

// Switch to the tlef-create database
db = db.getSiblingDB('tlef-create');

// Create the application user with read/write permissions
db.createUser({
  user: 'tlef-app',
  pwd: 'tlef-app-2024',
  roles: [
    {
      role: 'readWrite',
      db: 'tlef-create'
    }
  ]
});

print('Database and user created successfully!');
print('Connection string: mongodb://tlef-app:tlef-app-2024@localhost:27017/tlef-create');