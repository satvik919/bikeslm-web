import { NextRequest, NextResponse } from "next/server";
import { searchKB } from "@/lib/maintenance-kb";

export async function POST(req: NextRequest) {
  const { model, symptom } = await req.json();
  const hits = searchKB({ model, symptom: symptom || "" });
  return NextResponse.json({ hits });
}