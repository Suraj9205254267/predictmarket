import bcrypt from "bcryptjs";
import { PrismaClient, Role } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const hash = await bcrypt.hash("S@234ninja", 12);

  await prisma.user.upsert({
    where: { email: "Suraj@9205254267" },
    update: { passwordHash: hash, role: Role.ADMIN, name: "Default Admin" },
    create: {
      email: "Suraj@9205254267",
      passwordHash: hash,
      role: Role.ADMIN,
      name: "Default Admin"
    }
  });

  await prisma.appConfig.upsert({
    where: { id: "singleton" },
    update: {},
    create: {
      id: "singleton",
      logoSvg: "<svg viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'><rect width='64' height='64' rx='12' fill='#0B0F19'/><path d='M14 44L25 32L34 38L49 20' stroke='#00FFB2' stroke-width='4' fill='none'/><circle cx='34' cy='38' r='8' fill='#3B82F6'/></svg>"
    }
  });

  const assets = [
    { symbol: "RELIANCE", name: "Reliance Industries", type: "stock", exchange: "NSE" },
    { symbol: "TCS", name: "Tata Consultancy Services", type: "stock", exchange: "NSE" },
    { symbol: "INFY", name: "Infosys", type: "stock", exchange: "NSE" },
    { symbol: "HDFCBANK", name: "HDFC Bank", type: "stock", exchange: "NSE" },
    { symbol: "AXISBLUECHIP", name: "Axis Bluechip Fund", type: "mutual_fund", exchange: "BSE" }
  ];

  for (const asset of assets) {
    await prisma.asset.upsert({ where: { symbol: asset.symbol }, update: asset, create: asset });
  }

  const sources = [
    ["Reuters", "Global", "https://www.reuters.com"],
    ["Bloomberg", "Global", "https://www.bloomberg.com"],
    ["Moneycontrol", "India", "https://www.moneycontrol.com"],
    ["Mint", "India", "https://www.livemint.com"]
  ];

  for (const [name, region, url] of sources) {
    await prisma.newsSource.create({ data: { name, region, url } });
  }
}

main().finally(async () => prisma.$disconnect());
