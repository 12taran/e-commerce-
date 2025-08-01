const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Create admin user
  const adminPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'admin123', 12);
  
  const admin = await prisma.user.upsert({
    where: { email: process.env.ADMIN_EMAIL || 'admin@gamegearpro.com' },
    update: {},
    create: {
      email: process.env.ADMIN_EMAIL || 'admin@gamegearpro.com',
      name: 'Admin User',
      password: adminPassword,
      isAdmin: true,
    },
  });

  console.log('👤 Admin user created:', admin.email);

  // Create sample products
  const products = [
    {
      name: 'Razer DeathAdder V3 Pro',
      description: 'Wireless gaming mouse with Focus Pro 30K sensor, 90-hour battery life, and ergonomic design for competitive gaming.',
      price: 149.99,
      category: 'Mouse',
      stock: 25,
      imageUrl: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500'
    },
    {
      name: 'Logitech G Pro X Superlight',
      description: 'Ultra-lightweight wireless gaming mouse weighing less than 63 grams. Perfect for esports professionals.',
      price: 159.99,
      category: 'Mouse',
      stock: 30,
      imageUrl: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500'
    },
    {
      name: 'SteelSeries Apex Pro TKL',
      description: 'Mechanical gaming keyboard with OmniPoint adjustable switches and OLED Smart Display.',
      price: 199.99,
      category: 'Keyboard',
      stock: 15,
      imageUrl: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=500'
    },
    {
      name: 'Corsair K95 RGB Platinum XT',
      description: 'Full-size mechanical gaming keyboard with Cherry MX switches and dedicated macro keys.',
      price: 179.99,
      category: 'Keyboard',
      stock: 20,
      imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500'
    },
    {
      name: 'HyperX Cloud II Wireless',
      description: '7.1 surround sound wireless gaming headset with 30-hour battery life and memory foam ear cushions.',
      price: 149.99,
      category: 'Headset',
      stock: 35,
      imageUrl: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500'
    },
    {
      name: 'SteelSeries Arctis 7P',
      description: 'Wireless gaming headset designed for PlayStation with lossless 2.4GHz connection.',
      price: 169.99,
      category: 'Headset',
      stock: 28,
      imageUrl: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500'
    },
    {
      name: 'ASUS ROG Swift PG279QM',
      description: '27-inch 1440p gaming monitor with 240Hz refresh rate and G-SYNC compatibility.',
      price: 699.99,
      category: 'Monitor',
      stock: 12,
      imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500'
    },
    {
      name: 'LG 27GP950-B UltraGear',
      description: '27-inch 4K gaming monitor with 144Hz refresh rate and HDMI 2.1 support.',
      price: 799.99,
      category: 'Monitor',
      stock: 8,
      imageUrl: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500'
    },
    {
      name: 'Razer Stream Controller X',
      description: 'Customizable control panel with 12 tactile keys and haptic feedback for content creators.',
      price: 269.99,
      category: 'Accessories',
      stock: 18,
      imageUrl: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=500'
    },
    {
      name: 'Elgato HD60 S+',
      description: '4K60 HDR10 capture card for streaming and recording gameplay with zero-lag passthrough.',
      price: 199.99,
      category: 'Accessories',
      stock: 22,
      imageUrl: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=500'
    },
    {
      name: 'NZXT BLD Gaming PC - Starter Pro',
      description: 'Pre-built gaming PC with RTX 4060, Intel i5-13400F, 16GB RAM, and 1TB NVMe SSD.',
      price: 1299.99,
      category: 'PC',
      stock: 5,
      imageUrl: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=500'
    },
    {
      name: 'Origin Chronos Gaming PC',
      description: 'High-performance gaming PC with RTX 4080, AMD Ryzen 7 7800X3D, 32GB RAM, and custom cooling.',
      price: 2899.99,
      category: 'PC',
      stock: 3,
      imageUrl: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=500'
    }
  ];

  for (const productData of products) {
    await prisma.product.upsert({
      where: { name: productData.name },
      update: {},
      create: productData,
    });
  }

  console.log('🎮 Sample products created');

  // Create a sample regular user
  const userPassword = await bcrypt.hash('user123', 12);
  
  const user = await prisma.user.upsert({
    where: { email: 'user@example.com' },
    update: {},
    create: {
      email: 'user@example.com',
      name: 'John Gamer',
      password: userPassword,
      isAdmin: false,
    },
  });

  console.log('👤 Sample user created:', user.email);

  console.log('✅ Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
