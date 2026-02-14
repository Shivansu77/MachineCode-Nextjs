import connectDB from "@/lib/db";
import NoteClient from "@/components/NoteClient";

export default async function Home() {
  await connectDB();
  return (
    <div className="">
        <h1 className="text-3xl font-bold mb-6">Notes App</h1>
        <NoteClient />
    </div>
  );
}
