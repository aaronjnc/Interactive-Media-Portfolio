import "./Reflection.css";

const reflectionFiles = import.meta.glob<string>("../assets/Personal_Reflection.pdf", {
  eager: true,
  query: "?url",
  import: "default",
});
const pdfUrl = reflectionFiles["../assets/Personal_Reflection.pdf"];

function Reflection() {
    return (
        <main className="page reflection-page">
            <header className="page-header">
                <span>Blog</span>
                <span>November 2026</span>
            </header>
            <section className="reflection-intro" aria-labelledby="reflection-title">
                <p className="eyebrow">Project</p>
                <h1 id="reflection-title">
                Video
                <br />
                <em>Blog</em>
                </h1>
                <p>
                A written reflection on my work on the video production project.
                </p>
            </section>
            <section className="reflection-document" aria-labelledby="reflection-document-title">
                <div className="reflection-toolbar">
                <div>
                    <h2 id="reflection-document-title">Reflection</h2>
                </div>
                <div className="reflection-actions">
                <a href={pdfUrl} target="_blank" rel="noreferrer">
                    Open PDF
                </a>
                <a href={pdfUrl} download="Personal_Reflection.pdf">
                    Download <span aria-hidden="true">↓</span>
                </a>
                </div>
                </div>
                <iframe
                className="reflection-viewer"
                src={pdfUrl}
                title="Aaron King — blog entry"
                loading="lazy"
                />
                <p className="reflection-viewer-note">
                Can’t see the document?{" "}
                <a href={pdfUrl} target="_blank" rel="noreferrer">
                    Open the PDF in a new tab.
                </a>
                </p>
            </section>
        </main>
    );
}

export default Reflection;