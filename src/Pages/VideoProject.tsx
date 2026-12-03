/**
 * Video project page showing the commercial, its credits, and the project essay PDF.
 * By: Aaron King
 */

import "./VideoProject.css";
import videoProject from "../assets/Cheetah perfume.mp4";

// Loads the project essay PDF as a URL so it can be shown, opened, and downloaded
const essayFiles = import.meta.glob<string>("../assets/Videography_Group_Report.pdf", {
  eager: true,
  query: "?url",
  import: "default",
});
const essayUrl = essayFiles["../assets/Videography_Group_Report.pdf"];

/**
 * Builds the video project page with the title, video player, and essay viewer.
 * @returns the video project page element
 */
function VideoProject() {
    return (
        <>
        <main className="page inner-page film-page">
            {/*Header for the page*/}
            <header className="page-header">
                <span>Video Project</span>
                <span>November 2026</span>
            </header>

            {/*Title section with the page heading and the film's details*/}
            <section className="film-title">
                <p className="eyebrow">Project</p>
                <h1>
                Video
                <br />
                <em>Production</em>
                </h1>
                {/*Label/value pairs for director, runtime, and location*/}
                <div className="film-details">
                <span>Director</span>
                <strong>Aaron King</strong>
                <span>Runtime</span>
                <strong>01:55</strong>
                <span>Location</span>
                <strong>Limerick, Ireland</strong>
                </div>
            </section>

            {/*Video player for the commercial*/}
            <video className="film-player" controls>
                    <source src={videoProject} type="video/mp4"/>
            </video>

            {/*Essay section with the open/download links and the PDF viewer*/}
            <section className="film-essay" aria-labelledby="film-essay-title">
                <div className="film-essay-toolbar">
                <div>
                    <p className="eyebrow">01 / Project essay</p>
                    <h2 id="film-essay-title">Behind the Commercial.</h2>
                </div>
                    {/*Links to open the essay in a new tab or download it*/}
                    <div className="film-essay-actions">
                    <a href={essayUrl} target="_blank" rel="noreferrer">
                        Open PDF
                    </a>
                    <a href={essayUrl} download="Videography-Project-Essay.pdf">
                        Download <span aria-hidden="true">↓</span>
                    </a>
                    </div>
                </div>
                {/*Shows the essay PDF directly on the page*/}
                <iframe
                    className="film-essay-viewer"
                    src={essayUrl}
                    title="Cheetah Commercial — project essay"
                    loading="lazy"
                />
                {/*Backup link in case the browser can't display the PDF*/}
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