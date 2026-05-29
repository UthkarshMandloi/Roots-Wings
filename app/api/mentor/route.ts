import { NextResponse } from "next/server";
import { askMentor, type MentorMessage } from "@/lib/ai";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { messages?: MentorMessage[] };
  const result = await askMentor(body.messages ?? []);

  return NextResponse.json(result);
}
