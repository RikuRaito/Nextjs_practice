import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

interface LoginRequest {
  email: string;
  password: string;
}

export async function POST(req: Request) {
  try {
    const body: LoginRequest = await req.json();
    const { email, password } = body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }
    if (password !== user.password) {
      return NextResponse.json(
        { message: "Email or Password incorrect" },
        { status: 400 }
      );
    }
    console.log("ログイン成功");
    return NextResponse.json({ message: "Success" }, { status: 200 });
  } catch (err) {
    console.log("エラーが出ました");
    return NextResponse.json({ message: "Erorr", err }, { status: 500 });
  }
}
