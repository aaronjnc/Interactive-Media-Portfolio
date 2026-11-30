import "./Reflection.css";

const reflectionFiles = import.meta.glob<string>("../assets/reflection/reflection.pdf", {
  eager: true,
  query: "?url",
  import: "default",
});
const pdfUrl = reflectionFiles["../assets/reflection/reflection.pdf"];

function Reflection() {
    return (
        <main className="page reflection-page">
            <header className="page-header">
                <span>Reflection</span>
                <span>Based in Limerick, IE</span>
            </header>
            <section className="reflection-intro" aria-labelledby="reflection-title">
                <p className="eyebrow">A closer look at my practice</p>
                <h1 id="reflection-title">
                Behind
                <br />
                <em>the work.</em>
                </h1>
                <p>
                A written reflection on the ideas, decisions, and discoveries that shape my creative
                practice.
                </p>
            </section>
            <section className="reflection-document" aria-labelledby="reflection-document-title">
                <div className="reflection-toolbar">
                <div>
                    <p className="eyebrow">01 / Written reflection</p>
                    <h2 id="reflection-document-title">Notes on the process</h2>
                </div>
                {pdfUrl ? (
                    <div className="reflection-actions">
                    <a href={pdfUrl} target="_blank" rel="noreferrer">
                        Open PDF
                    </a>
                    <a href={pdfUrl} download="Maya-Carter-Reflection.pdf">
                        Download <span aria-hidden="true">↓</span>
                    </a>
                    </div>
                ) : (
                    <span className="reflection-file-type">PDF document</span>
                )}
                </div>
                {pdfUrl ? (
                <>
                    <iframe
                    className="reflection-viewer"
                    src={pdfUrl}
                    title="Maya Carter — written reflection"
                    loading="lazy"
                    />
                    <p className="reflection-viewer-note">
                    Can’t see the document?{" "}
                    <a href={pdfUrl} target="_blank" rel="noreferrer">
                        Open the PDF in a new tab.
                    </a>
                    </p>
                </>
                ) : (
                <div className="reflection-empty">
                    <span className="reflection-paper" aria-hidden="true">
                    <span>MC.</span>
                    <i />
                    <i />
                    <i />
                    </span>
                    <p className="eyebrow">A space for reflection</p>
                    <h3>The story behind the story.</h3>
                    <p>The written reflection will be available here once the PDF is added.</p>
                    <span className="reflection-pending">Not published yet</span>
                </div>
                )}
            </section>
        </main>
    );
}

export default Reflection;