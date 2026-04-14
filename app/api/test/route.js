import { connectDB } from "@/lib/db"
import { NextResponse } from "next/server";

export const GET = async () => {
  await connectDB();
  return NextResponse.json({
    success: true,
    message: 'DB connected successfully...'
  })
}
