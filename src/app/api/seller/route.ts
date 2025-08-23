import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "../auth/[...nextauth]/route"; 

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user?.email) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const data = await req.json();

  // Find logged-in user
  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  // Check if already a seller
  const existingSeller = await prisma.seller.findUnique({
    where: { userId: user.id },
  });

  if (existingSeller) {
    return NextResponse.json({ error: "Seller profile already exists" }, { status: 400 });
  }

  // Create seller profile linked to user
  const seller = await prisma.seller.create({
    data: {
      ...data,
      userId: user.id,
    },
  });

  return NextResponse.json({ message: "Seller registered", seller });
}
