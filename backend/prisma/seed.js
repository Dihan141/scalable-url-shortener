const Prisma = require("../utils/prismaClient");

async function main() {
  await Prisma.url.deleteMany();

  const newUrl = await Prisma.url.create({
    data: {
      originalUrl: "Wasdddddddddddddddd",
      shortCode: "asdf",
    },
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await Prisma.$disconnect();
    console.log("Seeded the database");
  });
