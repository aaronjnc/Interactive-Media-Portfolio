import "./VideoProject.css";
import videoProject from "../assets/Cheetah perfume.mp4";

const essayFiles = import.meta.glob<string>("../assets/Videography_Group_Report.pdf", {
  eager: true,
  query: "?url",
  import: "default",
});
const essayUrl = essayFiles["../assets/Videography_Group_Report.pdf"];

function VideoProject() {
    return (
        <>
        <main className="page inner-page film-page">
            <header className="page-header">
                <span>Video Project</span>
                <span>November 2026</span>
            </header>
            <section className="film-title">
                <p className="eyebrow">Project</p>
                <h1>
                Video
                <br />
                <em>Production</em>
                </h1>
                <div className="film-details">
                <span>Director</span>
                <strong>Aaron King</strong>
                <span>Runtime</span>
                <strong>01:55</strong>
                <span>Location</span>
                <strong>Limerick, Ireland</strong>
                </div>
            </section>
            <video className="film-player" controls>
                    <source src={videoProject} type="video/mp4"/>
            </video>
            <section className="film-essay" aria-labelledby="film-essay-title">
                <div className="film-essay-toolbar">
                <div>
                    <p className="eyebrow">01 / Project essay</p>
                    <h2 id="film-essay-title">Behind the Commercial.</h2>
                </div>
                    <div className="film-essay-actions">
                    <a href={essayUrl} target="_blank" rel="noreferrer">
                        Open PDF
                    </a>
                    <a href={essayUrl} download="Videography-Project-Essay.pdf">
                        Download <span aria-hidden="true">↓</span>
                    </a>
                    </div>
                </div>
                <iframe
                    className="film-essay-viewer"
                    src={essayUrl}
                    title="Cheetah Commercial — project essay"
                    loading="lazy"
                />
                <p className="film-essay-note">
                    Can’t see the essay?{" "}
                    <a href={essayUrl} target="_blank" rel="noreferrer">
                        Open the PDF in a new tab.
                    </a>
                </p>
            </section>
        </main>
        </>
    );
}

export default VideoProject;