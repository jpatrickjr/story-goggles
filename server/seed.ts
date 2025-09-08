import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { frameworks, glossaryTerms, playbooks, quizzes } from '@shared/schema';
import { frameworksData, glossaryData, playbooksData, quizzesData } from './seeds/help-center-data';

async function seedHelpCenter() {
  const sql = neon(process.env.DATABASE_URL!);
  const db = drizzle(sql);

  try {
    console.log('🌱 Seeding Help Center data...');

    // Seed frameworks
    console.log('📚 Seeding frameworks...');
    const typedFrameworksData = frameworksData.map(f => ({
      ...f,
      tags: f.tags as string[]
    }));
    await db.insert(frameworks).values(typedFrameworksData).onConflictDoNothing();
    console.log(`✅ Seeded ${frameworksData.length} frameworks`);

    // Seed glossary terms
    console.log('📖 Seeding glossary terms...');
    const typedGlossaryData = glossaryData.map(g => ({
      ...g,
      related: g.related as string[],
      aka: g.aka as string[]
    }));
    await db.insert(glossaryTerms).values(typedGlossaryData).onConflictDoNothing();
    console.log(`✅ Seeded ${glossaryData.length} glossary terms`);

    // Seed playbooks
    console.log('📋 Seeding playbooks...');
    const typedPlaybooksData = playbooksData.map(p => ({
      ...p,
      tags: p.tags as string[]
    }));
    await db.insert(playbooks).values(typedPlaybooksData).onConflictDoNothing();
    console.log(`✅ Seeded ${playbooksData.length} playbooks`);

    // Seed quizzes
    console.log('🧩 Seeding quizzes...');
    const typedQuizzesData = quizzesData.map(q => ({
      ...q,
      questions: q.questions as Array<{
        question: string;
        choices: string[];
        answerIndex: number;
        explanation: string;
      }>
    }));
    await db.insert(quizzes).values(typedQuizzesData).onConflictDoNothing();
    console.log(`✅ Seeded ${quizzesData.length} quizzes`);

    console.log('🎉 Help Center seeding completed successfully!');
    
  } catch (error) {
    console.error('❌ Error seeding Help Center data:', error);
    throw error;
  }
}

// Run the seeder if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedHelpCenter()
    .then(() => {
      console.log('✨ Seeding finished');
      process.exit(0);
    })
    .catch((error) => {
      console.error('💥 Seeding failed:', error);
      process.exit(1);
    });
}

export { seedHelpCenter };