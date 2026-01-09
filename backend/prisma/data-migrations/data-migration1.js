require("dotenv").config();
const Prisma = require("../../utils/prismaClient");

const main = async () => {
  const urls = await Prisma.url.findMany();

  for (const url of urls) {
    const shortUrl = `http://localhost:5000/${url.shortCode}`;

    await Prisma.url.update({
      where: { id: url.id },
      data: { shortUrl },
    });
  }
};

main()
  .catch((error) => {
    console.log(process.env.DATABASE_URL);
    console.log("There was an error updating the short url: ", error.message);
  })
  .finally(() => {
    console.log("Short url updated successfully");
    Prisma.$disconnect();
  });
