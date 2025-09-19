// import { PrismaClient } from '@prisma/client';
// import { products } from './products';

// import { PrismaClient } from '@prisma/client';
import { productos } from './products';
import { PrismaClient } from '../src/generated/prisma';

const prisma = new PrismaClient();

async function main() {
  console.log('Enviar datos de seed a la base de datos...');
  const existingProducts = await prisma.product.findMany({
    select: { stripePriceId: true },
  });
  console.log('Seeding completed.');
  const existingProductIds = new Set(
    existingProducts.map((p) => p.stripePriceId)
  );

  for (const prod of productos) {
    const { ...productData } = prod;

    if (!existingProductIds.has(productData.stripePriceId)) {
      await prisma.product.create({
        data: {
          name: productData.name,
          description: productData.description,
          price: productData.price,
          imageUrl: productData.imageUrl,
          stripePriceId: productData.stripePriceId,
          isFeatured: productData.isFeatured,
          createdAt: productData.createdAt,
          updatedAt: productData.updatedAt,
        },
      });
      console.log(`Producto creado: ${productData.name}`);
    }
  }
}

// async function seed() {
//     await prisma.product.deleteMany({});
//     await prisma.product.createMany({ data: productos });
// }

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
