import { chatTable } from "@/config/schema";
import { NextRequest, NextResponse } from "next/server";

import { db } from "@/config/db";
import { eq } from "drizzle-orm";

export async function PUT(request: NextRequest) {
  const { messages, frameId } = await request.json();

  const result = await db
    .update(chatTable)
    .set({ chatMessages: messages })
    .where(eq(chatTable.frameId, frameId));

  return NextResponse.json({ result: "Updated" });
}
