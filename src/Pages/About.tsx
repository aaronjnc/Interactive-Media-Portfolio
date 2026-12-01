import "./About.css";
import headshot_edit from "../assets/Headshot_Edit.png";

function About() {
    return (
        <main className="page about-page">
            <header className="page-header">
                <span>About</span>
                <span>Based in Limerick, IE</span>
            </header>
            <section className="about-intro" aria-labelledby="about-title">
                <p className="eyebrow">The person behind the work</p>
                <h1 id="about-title">
                Always
                <br />
                <em>looking closer.</em>
                </h1>
                <p className="about-lead">
                I’m Aaron, a programmer, technical designer, and interactive experience builder based in Limerick, Ireland.
                </p>
            </section>
            <section className="about-story" aria-labelledby="about-story-title">
                <div className="about-side-note">
                <span className="eyebrow">01 / Perspective</span>
                <figure className="about-portrait">
                    <img
                    src={headshot_edit}
                    alt="Maya Carter, visual designer, photographer, and director"
                    loading="lazy"
                    />
                    <figcaption>Maya Carter / Brooklyn, NY</figcaption>
                </figure>
                <span className="eyebrow">Curiosity comes first.</span>
                </div>
                <div className="about-body">
                <h2 id="about-story-title">
                    Different mediums.
                    <br />
                    One curious eye.
                </h2>
                <p>
                    I build vivid visual worlds for people and brands with something meaningful to say. My
                    work moves between design, still images, and film, always looking for the details that
                    make a story feel human.
                </p>
                <p>
                    I’m drawn to honest light, expressive color, and the quiet drama of everyday places.
                    Whether I’m composing a frame or shaping a visual direction, I want the work to feel
                    thoughtful, distinctive, and alive.
                </p>
                </div>
            </section>
            <section className="about-practice" aria-labelledby="about-practice-title">
                <h2 id="about-practice-title" className="eyebrow">
                02 / My practice
                </h2>
                <div>
                <p>
                    <span>01</span>Visual design & art direction
                </p>
                <p>
                    <span>02</span>Editorial & documentary photography
                </p>
                <p>
                    <span>03</span>Film & visual storytelling
                </p>
                </div>
            </section>
        </main>
    );
}

export default About;