import { PrismaClient, Category, Prisma } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const hashed = await bcrypt.hash('password', 10);
  // Create demo user
  const user = await prisma.user.upsert({
    where: { email: 'demo@nclexprep.test' },
    update: { hashedPassword: hashed },
    create: {
      email: 'demo@nclexprep.test',
      name: 'Demo Nurse',
      hashedPassword: hashed,
      progress: { create: {} },
    },
  });

  // Seed questions with choices
  const questionsData = [
    {
      stem: 'A patient is prescribed furosemide. Which electrolyte imbalance is most likely?',
      category: Category.PHARMACOLOGY,
      explanation: 'Loop diuretics like furosemide commonly cause hypokalemia due to increased potassium excretion.',
      choices: [
        { text: 'Hyperkalemia', isCorrect: false },
        { text: 'Hypokalemia', isCorrect: true },
        { text: 'Hypernatremia', isCorrect: false },
        { text: 'Hyponatremia', isCorrect: false },
      ],
    },
    {
      stem: 'Which intervention is priority for a post-op patient with sudden shortness of breath?',
      category: Category.MED_SURG,
      explanation: 'Assess airway/breathing first. Elevate HOB and apply oxygen while assessing.',
      choices: [
        { text: 'Encourage fluids', isCorrect: false },
        { text: 'Ambulate patient', isCorrect: false },
        { text: 'Elevate head of bed and apply O2', isCorrect: true },
        { text: 'Obtain blood glucose', isCorrect: false },
      ],
    },
    {
      stem: 'A toddler ingests a small toy. Which sign requires immediate attention?',
      category: Category.PEDIATRICS,
      explanation: 'Drooling with difficulty swallowing indicates possible airway obstruction.',
      choices: [
        { text: 'Drooling with difficulty swallowing', isCorrect: true },
        { text: 'Crying', isCorrect: false },
        { text: 'Playing quietly', isCorrect: false },
        { text: 'Mild cough', isCorrect: false },
      ],
    },
  ];

  for (const q of questionsData) {
    await prisma.question.create({
      data: {
        stem: q.stem,
        category: q.category,
        explanation: q.explanation,
        choices: { create: q.choices.map((c) => ({ text: c.text, isCorrect: c.isCorrect })) },
      },
    });
  }

  // Resources
  const resources = [
    { title: 'Pharmacology Basics', category: Category.PHARMACOLOGY, url: 'https://example.com/pharm', content: 'Drug classes, side effects, and nursing considerations.' },
    { title: 'Medical-Surgical Essentials', category: Category.MED_SURG, url: 'https://example.com/medsurg', content: 'Priority interventions, labs, and pathophysiology.' },
    { title: 'Pediatrics Growth & Development', category: Category.PEDIATRICS, url: 'https://example.com/peds', content: 'Milestones and common pediatric conditions.' },
  ];

  for (const r of resources) {
    await prisma.resource.create({ data: r });
  }

  // Simple attempt with answers
  const firstQuestion = await prisma.question.findFirst({ include: { choices: true } });
  if (firstQuestion) {
    const correctChoice = firstQuestion.choices.find((c) => c.isCorrect) ?? firstQuestion.choices[0];
    await prisma.quizAttempt.create({
      data: {
        userId: user.id,
        startedAt: new Date(),
        completedAt: new Date(),
        durationSeconds: 120,
        score: 100,
        answers: {
          create: [{ questionId: firstQuestion.id, choiceId: correctChoice.id, isCorrect: true }],
        },
      },
    });
  }

  // Update progress counts
  const totals = await prisma.question.count();
  await prisma.progress.update({
    where: { userId: user.id },
    data: { totalQuestions: totals, answeredQuestions: 1, correctAnswers: 1, weakCategories: { peds: 0, pharm: 0, medSurg: 0 } as Prisma.JsonValue },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
