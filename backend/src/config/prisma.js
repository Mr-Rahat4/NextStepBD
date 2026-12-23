require("dotenv").config();

const fs = require("fs");
const path = require("path");
const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

const caPath = path.join(__dirname, "../../prisma/supabase-ca.crt");

const connectionUrl = new URL(process.env.DATABASE_URL);

connectionUrl.searchParams.delete("sslmode");
connectionUrl.searchParams.delete("sslrootcert");
connectionUrl.searchParams.delete("sslcert");
connectionUrl.searchParams.delete("sslkey");

const adapter = new PrismaPg({
  connectionString: connectionUrl.toString(),
  ssl: {
    ca: fs.readFileSync(caPath, "utf8"),
    rejectUnauthorized: true,
  },
});

const prisma = new PrismaClient({ adapter });

module.exports = { prisma };