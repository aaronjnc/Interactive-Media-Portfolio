import "./VideoProject.css";
import videoProject from "../assets/Cheetah perfume.mp4";

function VideoProject() {
    return (
        <>
        <div className="page inner-page film-page">
            <header className="page-header">
                <span>Video Project</span>
                <span>Based in Limerick, IE</span>
            </header>
            <section className="film-title">
                <p className="eyebrow">Short documentary / 2024</p>
                <h1>
                The Space
                <br />
                <em>Between</em>
                </h1>
                <div className="film-details">
                <span>Director</span>
                <strong>Maya Carter</strong>
                <span>Runtime</span>
                <strong>08:42</strong>
                <span>Location</span>
                <strong>Nova Scotia</strong>
                </div>
            </section>
            <video className="film-player" controls>
                    <source src={videoProject} type="video/mp4"/>
            </video>
            <section className="film-about">
                <p className="eyebrow">Synopsis</p>
                <p className="film-lead">
                A quiet portrait of two sisters, a changing coastline, and everything we inherit without
                words.
                </p>
                <div className="film-description">
                <p>
                    Shot over seven days along the North Atlantic, <em>The Space Between</em> follows Mara
                    and Elise as they return to their childhood home for one final summer.
                </p>
                <p>The film looks at memory as a landscape: always moving, never entirely gone.</p>
                </div>
            </section>
        </div>
        </>
    );
}

export default VideoProject;