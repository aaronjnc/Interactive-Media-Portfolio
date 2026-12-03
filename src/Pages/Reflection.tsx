/**
 * Reflection page that displays my written reflection PDF with options to open or download it.
 * By: Aaron King
 */

import "./Reflection.css";

// Loads the reflection PDF as a URL so it can be shown, opened, and downloaded
const reflectionFiles = import.meta.glob<string>("../assets/Personal_Reflection.pdf", {
  eager: true,
  query: "?url",
  import: "default",
});
const pdfUrl = reflectionFiles["../assets/Personal_Reflection.pdf"];

/**
 * Builds the reflection page with the intro and the embedded PDF viewer.
 * @returns the reflection page element
 */
function Reflection() {
    return (
        <main className="page reflection-page">
            {/*Header for the page*/}
            <header className="page-header">
                <span>Blog</span>
                <span>November 2026</span>
            </header>

            {/*Intro section with the page title and a short description*/}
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

            {/*Document section with the open/download links and the PDF viewer*/}
            <section className="reflection-document" aria-labelledby="reflection-document-title">
                <div className="reflection-toolbar">
                <div>
                    <h2 id="reflection-document-title">Reflection</h2>
                </div>
                {/*Links to open the PDF in a new tab or download it*/}
                <div className="reflection-actions">
                <a href={pdfUrl} target="_blank" rel="noreferrer">
                    Open PDF
                </a>
                <a href={pdfUrl} download="Personal_Reflection.pdf">
                    Download <span aria-hidden="true">↓</span>
                </a>
                </div>
                </div>
                {/*Shows the PDF directly on the page*/}
                <iframe
                className="reflection-viewer"
                src={pdfUrl}
                title="Aaron King — blog entry"
                loading="lazy"
                />
                {/*Backup link in case the browser can't display the PDF*/}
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