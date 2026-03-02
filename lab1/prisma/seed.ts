// prisma/seed.ts
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const articles = [
  {
    title: "Getting Started with Next.js 14",
    body: "Next.js 14 introduces a new era of React development with the App Router, Server Components, and improved performance. In this article, we explore what makes this version special and how to get started quickly with modern web development practices.",
  },
  {
    title: "Mastering TypeScript in 2024",
    body: "TypeScript has become the standard for large-scale JavaScript applications. We cover the most important features including advanced types, decorators, and how to integrate TypeScript seamlessly into your Next.js projects for maximum developer productivity.",
  },
  {
    title: "TailwindCSS Tips and Tricks",
    body: "TailwindCSS revolutionized how developers write CSS. From custom configurations to advanced responsive design patterns, this guide covers everything you need to build beautiful, consistent UIs without leaving your HTML or JSX files.",
  },
  {
    title: "PostgreSQL Performance Optimization",
    body: "Learn how to write efficient queries, set up indexes properly, and optimize your PostgreSQL database for high-traffic applications. We dive into EXPLAIN ANALYZE, connection pooling, and caching strategies that make a real difference.",
  },
  {
    title: "Building REST APIs with Next.js",
    body: "Next.js App Router makes it incredibly easy to build full-stack APIs. This article walks through creating robust, type-safe API routes with proper error handling, validation, and authentication patterns you can use in production.",
  },
  {
    title: "Prisma ORM Deep Dive",
    body: "Prisma is the modern database toolkit for TypeScript developers. We explore schema design, migrations, relations, and advanced querying techniques that will help you build data-driven applications with confidence and type safety.",
  },
];

async function main() {
  console.log("🌱 Starting seed...");

  // Clear existing data
  await prisma.article.deleteMany();
  console.log("🗑️  Cleared existing articles");

  // Insert seed data
  for (const article of articles) {
    const created = await prisma.article.create({ data: article });
    console.log(`✅ Created article: "${created.title}" (id: ${created.id})`);
  }

  console.log(`\n🎉 Seed completed! ${articles.length} articles created.`);
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
