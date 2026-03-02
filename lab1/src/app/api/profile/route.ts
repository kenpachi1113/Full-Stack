import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function PATCH(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { name, age, bio, currentPassword, newPassword } = body;

  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

  // Password change
  if (currentPassword && newPassword) {
    if (!user.password) return NextResponse.json({ error: "No password set" }, { status: 400 });
    const valid = await bcrypt.compare(currentPassword, user.password);
    if (!valid) return NextResponse.json({ error: "Wrong current password" }, { status: 400 });
    const hashed = await bcrypt.hash(newPassword, 10);
    await prisma.user.update({ where: { email: session.user.email }, data: { password: hashed } });
    return NextResponse.json({ message: "Password updated" });
  }

  const updated = await prisma.user.update({
    where: { email: session.user.email },
    data: {
      ...(name !== undefined && { name }),
      ...(age !== undefined && { age: Number(age) }),
      ...(bio !== undefined && { bio }),
    },
  });

  return NextResponse.json(updated);
}

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    select: { id: true, name: true, email: true, image: true, age: true, bio: true },
  });

  return NextResponse.json(user);
}
