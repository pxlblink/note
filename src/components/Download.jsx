export default function Download({ note }) {
  function handleDownload() {
    const blob = new Blob([note], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "text.md";

    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  return (
    <button
      className="block py-1 px-2 mx-2 mt-2 h-full text-white bg-gray-800 rounded-md"
      onClick={() => handleDownload()}
    >
      Download markdown
    </button>
  );
}
