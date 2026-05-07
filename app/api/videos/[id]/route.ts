import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import db from "@/lib/db";

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { userId } = auth();

    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    if (!params.id) {
      return new NextResponse("Video ID is required", { status: 400 });
    }

    // Attempt to delete the video record from the database
    // We assume cloudinary assets might be cleaned up via a separate webhook or cron job,
    // or you can add Cloudinary SDK logic here to delete the asset from Cloudinary as well.
    const deletedVideo = await db.video.delete({
      where: {
        id: params.id,
      },
    });

    return NextResponse.json(deletedVideo);
  } catch (error) {
    console.error("[VIDEO_DELETE]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
