import { useState } from "react";
import InputNote from "../components/InputNote";
import NoteRenderer from "../components/NoteRenderer";
import Header from "../components/Header";
import Download from "../components/Download";

export default function Home() {
  const [note, setNote] = useState("");

  return (
    <>
      <Header />
      <div className="flex border-y h-[85vh]">
        <InputNote setNote={setNote} />
        <NoteRenderer note={note} />
      </div>
      <Download note={note} />
    </>
  );
}
