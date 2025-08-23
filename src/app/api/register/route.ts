import { NextResponse } from "next/server";

// Mock DB
let users: any[] = [];

export async function POST(req: Request) {
  const { email, password, name } = await req.json();

  // check if user exists
  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return NextResponse.json({ error: "User already exists" }, { status: 400 });
  }

  // save new user
  const newUser = { id: Date.now(), email, password, name };
  users.push(newUser);

  return NextResponse.json({ message: "User registered", user: newUser });
}
