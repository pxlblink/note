import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function NoteRenderer({ note }) {
  return (
    <div className="p-3 w-1/2">
      <div className="reset-tw">
        <Markdown remarkPlugins={[remarkGfm]}>{note}</Markdown>
      </div>
    </div>
  );
}
