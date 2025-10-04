import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  // Create admin user
  const hashedPassword = await bcrypt.hash('password123', 10);
  await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      name: 'Admin User',
      email: 'admin@example.com',
      password: hashedPassword,
      role: 'admin',
    },
  });
  console.log('Admin user created/updated.');

  // Create categories and products (if they don't exist)
  // ... (omitting for brevity, assuming this part is unchanged)

  // Clear existing homepage content
  await prisma.heroBanner.deleteMany({});
  await prisma.justForYouCard.deleteMany({});
  console.log('Cleared old homepage content.');

  // Create Hero Banners
  await prisma.heroBanner.create({
    data: { title: 'Digital Deals Galore', description: 'Get the best prices on your favorite digital subscriptions.', imageKey: '00_generic_facebook-001.jpg', link: '/products', order: 1, isActive: true, createdAt: new Date() }
  });
  await prisma.heroBanner.create({
    data: { title: 'Endless Entertainment', description: 'Stream your favorite movies and shows.', imageKey: 'streaming-category.jpg', link: '/categories/streaming-services', order: 2, isActive: true, createdAt: new Date() }
  });
  await prisma.heroBanner.create({
    data: { title: 'Level Up Your Gaming', description: 'Discover new worlds with gaming subscriptions.', imageKey: 'gaming-category.jpg', link: '/categories/gaming-subscriptions', order: 3, isActive: true, createdAt: new Date() }
  });
  console.log('Created hero banners.');

  // Create Just For You Cards
  await prisma.justForYouCard.createMany({
    data: [
      { title: 'Gaming Subscriptions', description: 'Up to 30% off on premium gaming services.', imageKey: 'gaming-category.jpg', link: '/products?category=gaming', order: 1 },
      { title: 'Movie & TV Streaming', description: 'Get your first 3 months for just $1.', imageKey: 'streaming-category.jpg', link: '/products?category=streaming', order: 2 },
    ],
  });
  console.log('Created Just For You cards.');

  // Create default site settings (now simplified)
  await prisma.siteSetting.upsert({ where: { key: 'logoImageKey' }, update: {}, create: { key: 'logoImageKey', value: '00_generic_facebook-001.jpg' } });
  await prisma.siteSetting.upsert({ where: { key: 'fontFamily' }, update: {}, create: { key: 'fontFamily', value: 'inter' } });
  await prisma.siteSetting.upsert({ where: { key: 'headlineFontFamily' }, update: {}, create: { key: 'headlineFontFamily', value: 'inter' } });
  console.log('Created/updated default site settings.');

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });