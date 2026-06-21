import { DocumentType, PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  const novel = await prisma.novel.upsert({
    where: { slug: 'the-first-world' },
    update: {},
    create: {
      name: 'The First World',
      slug: 'the-first-world',
      description: 'Dự án mẫu để khám phá Novel World Builder.',
    },
  });

  await prisma.document.upsert({
    where: {
      novelId_slug: {
        novelId: novel.id,
        slug: 'world-rules',
      },
    },
    update: {},
    create: {
      novelId: novel.id,
      title: 'Luật thế giới',
      slug: 'world-rules',
      type: DocumentType.WORLD_RULES,
      content: '# Luật thế giới\n\nGhi lại các quy luật bất biến của thế giới tại đây.',
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error: unknown) => {
    console.error(error);
    await prisma.$disconnect();
    throw error;
  });
