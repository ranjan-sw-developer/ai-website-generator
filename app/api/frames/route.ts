import { db } from "@/config/db";
import { chatTable, frameTable } from "@/config/schema";
import { and, eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const frameId = searchParams.get("frameId");
  const projectId = searchParams.get("projectId");

  try {
    const frameResult = await db
      .select()
      .from(frameTable)
      //@ts-ignore
      .where(eq(frameTable.frameId, frameId));

    const chatResult = await db
      .select()
      .from(chatTable)
      //@ts-ignore
      .where(eq(chatTable.frameId, frameId));

    const finalResult = {
      ...frameResult[0],
      chatMessages: chatResult[0].chatMessages,
    };

    return NextResponse.json(finalResult);
  } catch (err) {
    console.log("TEST ERROR ==>", err);
  }
}

export async function PUT(request: NextRequest) {
  const { designCode, frameId, projectId } = await request.json();

  const result = await db
    .update(frameTable)
    .set({ designCode: designCode })
    .where(
      and(eq(frameTable.frameId, frameId), eq(frameTable.projectId, projectId))
    );

  return NextResponse.json({ result: "Updated Successfully" });
}
