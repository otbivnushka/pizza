import { prisma } from '@/prisma/prisma-client';
import { getUserSession } from '@/shared/lib/get-user-session';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const user = await getUserSession();
    if (!user) throw new Error('User not found');

    const data = await prisma.user.findUnique({
      where: {
        id: Number(user.id),
      },
      select: {
        email: true,
        fullName: true,
      },
    });

    return NextResponse.json(data);
  } catch (error) {
    console.log(error);
    return NextResponse.json({ message: error }, { status: 500 });
  }
}
