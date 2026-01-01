export default function InputNote({ setNote }) {
  function handleKeyDown(event) {
    if (event.which == 9) {
      event.preventDefault();
      let target = event.target;
      let start = event.target.selectionStart;
      let end = event.target.selectionEnd;

      target.value =
        target.value.substring(0, start) + "\t" + target.value.substring(end);

      end = start + 1;
      start = end;
    }
  }

  return (
    <div className="w-1/2">
      <textarea
        className="p-2 w-full h-full border-r"
        onChange={(event) => setNote(event.target.value)}
        onKeyDown={handleKeyDown}
      ></textarea>
    </div>
  );
}
