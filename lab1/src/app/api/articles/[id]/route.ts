// src/app/api/articles/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/articles/:id
export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const article = await prisma.article.findUnique({
      where: { id: Number(params.id) },
    });

    if (!article) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 });
    }

    return NextResponse.json(article);
  } catch (error) {
    console.error("GET /api/articles/:id error:", error);
    return NextResponse.json({ error: "Failed to fetch article" }, { status: 500 });
  }
}

// PATCH /api/articles/:id — update article
export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await req.json();
    const { title, body: content, published } = body;

    const article = await prisma.article.update({
      where: { id: Number(params.id) },
      data: {
        ...(title !== undefined && { title }),
        ...(content !== undefined && { body: content }),
        ...(published !== undefined && { published }),
      },
    });

    return NextResponse.json(article);
  } catch (error) {
    console.error("PATCH /api/articles/:id error:", error);
    return NextResponse.json({ error: "Failed to update article" }, { status: 500 });
  }
}

// DELETE /api/articles/:id
export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await prisma.article.delete({
      where: { id: Number(params.id) },
    });

    return NextResponse.json({ message: "Article deleted successfully" });
  } catch (error) {
    console.error("DELETE /api/articles/:id error:", error);
    return NextResponse.json({ error: "Failed to delete article" }, { status: 500 });
  }
}
