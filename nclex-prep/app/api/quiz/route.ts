import { prisma } from '@/app/lib/prisma';
import { NextResponse } from 'next/server';

export async function GET() {
  const questions = await prisma.question.findMany({
    take: 10,
    orderBy: { id: 'desc' },
    include: { choices: true },
  });
  return NextResponse.json({ questions });
}
