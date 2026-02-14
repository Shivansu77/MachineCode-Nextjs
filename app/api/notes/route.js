import dbConnect from "@/lib/db";
import Note from "@/models/Note";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await dbConnect();

    const notes = await Note.find({}).sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      data: notes,
    });
  } catch (error) {
    console.error("Create note error:", error);

    if (error?.name === "ValidationError") {
      return NextResponse.json(
        {
          success: false,
          error: error.message,
        },
        { status: 422 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: error?.message || "Unexpected error",
      },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    await dbConnect();

    const body = await request.json();
    const title = typeof body?.title === "string" ? body.title.trim() : "";
    const content = typeof body?.content === "string" ? body.content.trim() : "";

    if (!title || !content) {
      return NextResponse.json(
        {
          success: false,
          error: "Title and content are required.",
        },
        { status: 422 }
      );
    }

    if (title.length > 100) {
      return NextResponse.json(
        {
          success: false,
          error: "Title must be 100 characters or fewer.",
        },
        { status: 422 }
      );
    }

    if (content.length > 2000) {
      return NextResponse.json(
        {
          success: false,
          error: "Content must be 2000 characters or fewer.",
        },
        { status: 422 }
      );
    }

    const note = await Note.create({ title, content });

    return NextResponse.json(
      {
        success: true,
        data: note,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 400 }
    );
  }
}
