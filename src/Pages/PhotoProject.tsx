import './PhotoProject.css'
import headshot from "../assets/Headshot.png";
import headshot_edit from "../assets/Headshot_Edit.png";
import aesthetic from "../assets/Aesthetic.png";
import aesthetic_edit from "../assets/Aesthetic_Edit.png";
import passion from "../assets/Passion.jpg";
import passion_edit from "../assets/Passion_Edit.png";
import { useState } from "react";

type PhotoInfo = {
  number: string;
  title: string;
  type: string;
  text: string;
  before: string;
  after: string;
  alt: string;
  settings: {
    aperture: string;
    iso: string;
    shutterSpeed: string;
  };
  uneditedDescription: string;
  editedDescription: string;
};

const photoProjects: PhotoInfo[] = [
  {
    number: "01",
    title: "Me",
    type: "Headshot / 2026",
    text: "",
    before: headshot,
    after: headshot_edit,
    alt: "Headshot of my face with blurred trees in the background.",
    settings: { aperture: "f/1.9", iso: "640", shutterSpeed: "1/24s" },
    uneditedDescription: "For my headshot my main priority was ensuring that I was the focus of the picture. I increased the aperture to make the background blurry causing my silhouette to pop out in the image more. I still wanted to have the trees in the background to provide some colour and make it a bit more interesting. I had a phone flashlight positioned behind the camera to allow for lighting that was not just natural or my overhead lights. Since this was a still image, I slowed the speed significantly, this also helped as too much light quickly washes me out. When adjusting the ISO I set it to 640 to ensure that there was still light on my face, with how low the shutter speed was, but also that I wasn’t overexposed. When playing around with the settings, turning up the ISO anymore basically caused my face to disappear in the light so I felt this was a nice medium that allowed my features to be seen clearly.",
    editedDescription: "When editing my photo I wanted to remove some of the redness in my face, either from a combination of the flash or just how easily I turn red through any activity. I reduced the red value in the image to gain this result, I’m worried it may have taken too much colour out of my skin, but I do think it is a better result. I also adjusted the curves to make the image a bit darker as after the red adjustments I was looking a bit pale and this helped make it look more natural.",
  },
  {
    number: "02",
    title: "Plassey\nMill",
    type: "Aesthetic / 2026",
    text: "",
    before: aesthetic,
    after: aesthetic_edit,
    alt: "A old tower visible through the green trees.",
    settings: { aperture: "f/1.64", iso: "25", shutterSpeed: "1/486s" },
    uneditedDescription: "For my aesthetic image I walked the trail along the Shannon River looking for inspirations. I found this tower, which I believe are the Plassey Mill Ruins, and I felt it was framed perfectly through the trees giving it a bit of a cool but spooky look. When taking the picture, I played around with the aperture a bit until I landed on this level, something may have been wrong with the aperture level but turning it up or down caused it to become blurry. For the speed I set it to 1/486s because I wanted to make sure I captured the leaves in the foreground, but they weren’t moving enough to justify a higher speed. The ISO I set quite low to keep a bit of the darkness to add to the spooky element of the tower. ",
    editedDescription: "For the edited image I mainly just wanted to add some colour to the image as I felt in the darkness a lot of it was lost. This was particularly noticeable in the leaves. I did a colour enhancement on the image to make the green of the leaves pop a bit more. Then I increased the lightness of the image a bit to allow for more in the darkness to be visible. After the changes, I felt the image was a bit too bright so using the curves I darkened the image a bit to bring back the spookiness. ",
  },
  {
    number: "03",
    title: "Sunset",
    type: "Passion / 2026",
    text: "",
    before: passion,
    after: passion_edit,
    alt: "Woman stands in the foreground as the sun sets behind her.",
    settings: { aperture: "f/1.6", iso: "32", shutterSpeed: "1/143s" },
    uneditedDescription: "For my passion image I took a photo of my girlfriend who I have been with for 5 years and came with to Limerick. I wanted to ensure she was the focus of the image so I increased the aperture to f/1.6 to blur the trees a bit, they should be visible to give a pretty background to the image but not be the focal point. The speed did not need to be set that high as it was just of a person standing still, I turned it up a little bit from 1/100s because it was a bit windy. For the ISO, I turned it up to 32 to ensure enough light entered the camera to capture the amazing highlight the setting sun was adding around her.",
    editedDescription: "For the edited image, I went a bit stylized. I wanted the colours to really pop, particularly her hair. I forget all the steps I performed to get to this point, but I started with an auto-colour enhance that really captured my goal of making everything pop quite a bit more. Using the Colour Balancer I increased the value of red by quite a bit, making her hair shine quite a bit more but also spreading the sunset across the clouds quite a bit more. It may be too stylized for traditional photography but perfectly captures the colourful view I wanted to capture.",
  },
];

function PhotoStory({ project }: { project: (typeof photoProjects)[number] }) {
  const [position, setPosition] = useState(50);
  const title = project.title.replace("\n", " ");
  const updatePosition = (clientX: number, element: HTMLDivElement) => {
    const { left, width } = element.getBoundingClientRect();
    setPosition(Math.max(0, Math.min(100, ((clientX - left) / width) * 100)));
  };

  return (
    <article className="photo-story">
      <div className="story-number">{project.number}</div>
      <div className="story-slider">
        <div
          className="story-image comparison"
          role="slider"
          tabIndex={0}
          aria-label={`${title}: compare before and after`}
          aria-orientation="horizontal"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          aria-valuetext={`${Math.round(position)}% before, ${100 - Math.round(position)}% after`}
          onPointerDown={(event) => {
            if (!event.isPrimary || event.button !== 0) return;
            event.currentTarget.focus({ preventScroll: true });
            event.currentTarget.setPointerCapture(event.pointerId);
            updatePosition(event.clientX, event.currentTarget);
          }}
          onPointerMove={(event) => {
            if (event.currentTarget.hasPointerCapture(event.pointerId)) {
              updatePosition(event.clientX, event.currentTarget);
            }
          }}
          onPointerUp={(event) => {
            if (event.currentTarget.hasPointerCapture(event.pointerId)) {
              event.currentTarget.releasePointerCapture(event.pointerId);
            }
          }}
          onKeyDown={(event) => {
            const step = event.shiftKey ? 10 : 1;
            const changes: Record<string, number> = {
              ArrowLeft: -step,
              ArrowDown: -step,
              ArrowRight: step,
              ArrowUp: step,
              PageDown: -10,
              PageUp: 10,
            };
            if (event.key === "Home" || event.key === "End") {
              event.preventDefault();
              setPosition(event.key === "Home" ? 0 : 100);
            } else if (event.key in changes) {
              event.preventDefault();
              setPosition((current) => Math.max(0, Math.min(100, current + changes[event.key])));
            }
          }}
        >
          <div className="comparison-layer" style={{ clipPath: `inset(0 0 0 ${position}%)` }}>
            <img
              src={project.after}
              alt={`${project.alt}, after editing`}
              loading="lazy"
              draggable={false}
            />
            <span className="comparison-label after-label">After</span>
          </div>
          <div className="comparison-layer" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
            {/* Sample treatment until separate original and edited files are supplied. */}
            <img
              src={project.before}
              alt={`${project.alt}, before editing`}
              loading="lazy"
              draggable={false}
            />
            <span className="comparison-label before-label">Before</span>
          </div>
          <div className="comparison-divider" style={{ left: `${position}%` }} aria-hidden="true">
            <span className="comparison-handle">
              ‹<span />›
            </span>
          </div>
        </div>
        <p className="comparison-hint">
          Drag to compare <span>Before / After</span>
        </p>
      </div>
      <div className="story-copy">
        <p className="eyebrow">{project.type}</p>
        <h2>
          {project.title.split("\n").map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h2>
        <p>{project.text}</p>
        <dl className="photo-settings" aria-label={`${title} camera settings`}>
          <div>
            <dt>Aperture</dt>
            <dd>{project.settings.aperture || "Not specified"}</dd>
          </div>
          <div>
            <dt>ISO</dt>
            <dd>{project.settings.iso || "Not specified"}</dd>
          </div>
          <div>
            <dt>Shutter speed</dt>
            <dd>{project.settings.shutterSpeed || "Not specified"}</dd>
          </div>
        </dl>
      </div>
      <div className="photo-process">
        <section aria-labelledby={`unedited-${project.number}`}>
          <h3 id={`unedited-${project.number}`}>
            <span>01 /</span> Unedited
          </h3>
          <p>
            {project.uneditedDescription ||
              "Add notes about the original image: the light, composition, and exposure before editing."}
          </p>
        </section>
        <section aria-labelledby={`edited-${project.number}`}>
          <h3 id={`edited-${project.number}`}>
            <span>02 /</span> Edited
          </h3>
          <p>
            {project.editedDescription ||
              "Add notes about the edited image: the adjustments made, why you made them, and their effect on the final photograph."}
          </p>
        </section>
      </div>
    </article>
  );
}

function Photography() {
  return (
    <main className="page inner-page">
      <header className="page-header">
        <span>Portfolio</span>
        <span>Based in Limerick, IE</span>
      </header>
      <section className="inner-intro">
        <p className="eyebrow">Selected series</p>
        <h1>
          Stories in
          <br />
          <em>still frames.</em>
        </h1>
        <p className="intro-copy">
          Observational images shaped by color, honest light, and the details that make a place feel
          alive.
        </p>
      </section>
      <div className="photo-projects">
        {photoProjects.map((project) => (
          <PhotoStory key={project.number} project={project} />
        ))}
      </div>
    </main>
  );
}

export default Photography;