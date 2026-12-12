// MongoDB shell script: create Marketplace database with product and categories collections
use('Marketplace');

db.createCollection('product');
db.createCollection('categories');

db.categories.insertMany([
  { name: 'Linux VPS' },
  { name: 'Windows VPS' },
  { name: 'Cloud VPS' }
]);

db.product.insertMany([
  { name: 'Starter VPS 1GB', description: '1 vCPU, 1GB RAM, 25GB NVMe SSD, 1TB bandwidth - ideal for small websites and blogs.', price: 4.99, quantity: 120, category: 'Linux VPS' },
  { name: 'Basic VPS 2GB', description: '1 vCPU, 2GB RAM, 50GB NVMe SSD, 2TB bandwidth - great for personal projects.', price: 8.99, quantity: 85, category: 'Linux VPS' },
  { name: 'Business VPS 4GB', description: '2 vCPU, 4GB RAM, 80GB NVMe SSD, 3TB bandwidth - for growing business apps.', price: 16.99, quantity: 60, category: 'Linux VPS' },
  { name: 'Windows VPS 4GB', description: '2 vCPU, 4GB RAM, 100GB SSD, Windows Server 2022 license included.', price: 24.99, quantity: 40, category: 'Windows VPS' },
  { name: 'Windows VPS 8GB', description: '4 vCPU, 8GB RAM, 160GB SSD, Windows Server 2022, RDP access, 4TB bandwidth.', price: 39.99, quantity: 30, category: 'Windows VPS' },
  { name: 'Cloud VPS Pro 8GB', description: '4 vCPU, 8GB RAM, 200GB NVMe SSD, cloud infrastructure with auto-scaling.', price: 34.99, quantity: 50, category: 'Cloud VPS' },
  { name: 'Cloud VPS Enterprise 16GB', description: '8 vCPU, 16GB RAM, 400GB NVMe SSD, dedicated resources, 99.99% SLA uptime.', price: 64.99, quantity: 20, category: 'Cloud VPS' }
]);

print('=== show dbs ===');
db.adminCommand({ listDatabases: 1 }).databases.forEach(d => print(d.name));
print('=== show collections ===');
db.getCollectionNames().forEach(c => print(c));
print('=== db.product.find() ===');
db.product.find().forEach(doc => printjson(doc));
print('=== db.categories.find() ===');
db.categories.find().forEach(doc => printjson(doc));
print('=== counts ===');
print('product count: ' + db.product.countDocuments());
print('categories count: ' + db.categories.countDocuments());
