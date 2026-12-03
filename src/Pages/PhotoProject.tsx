/**
 * Photography page showing the photo series with camera settings, editing notes, and a full-size image viewer.
 * By: Aaron King
 */

import './PhotoProject.css'
import headshot from "../assets/Headshot_Thumbnail.png";
import headshot_edit from "../assets/Headshot_Edit.png";
import aesthetic from "../assets/Aesthetic_Thumbnail.png";
import aesthetic_edit from "../assets/Aesthetic_Edit.png";
import passion from "../assets/Passion_Thumbnail.png";
import passion_edit from "../assets/Passion_Edit.png";
import { useState, useRef, useEffect } from "react";

/**
 * Describes the information stored for each photo in the series.
 */
type PhotoInfo = {
  number: string;
  title: string;
  type: string;
  text: string;
  thumbnail: string;
  image: string;
  alt: string;
  settings: {
    aperture: string;
    iso: string;
    shutterSpeed: string;
  };
  uneditedDescription: string;
  editedDescription: string;
};

/**
 * List of the three photos and their details, used to build each section of the page.
 * A "\n" in a title splits it onto two lines.
 */
const photoProjects: PhotoInfo[] = [
  {
    number: "01",
    title: "Me",
    type: "Headshot / 2026",
    text: "",
    thumbnail: headshot,
    image: headshot_edit,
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
    thumbnail: aesthetic,
    image: aesthetic_edit,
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
    thumbnail: passion,
    image: passion_edit,
    alt: "Woman stands in the foreground as the sun sets behind her.",
    settings: { aperture: "f/1.6", iso: "32", shutterSpeed: "1/143s" },
    uneditedDescription: "For my passion image I took a photo of my girlfriend who I have been with for 5 years and came with to Limerick. I wanted to ensure she was the focus of the image so I increased the aperture to f/1.6 to blur the trees a bit, they should be visible to give a pretty background to the image but not be the focal point. The speed did not need to be set that high as it was just of a person standing still, I turned it up a little bit from 1/100s because it was a bit windy. For the ISO, I turned it up to 32 to ensure enough light entered the camera to capture the amazing highlight the setting sun was adding around her.",
    editedDescription: "For the edited image, I went a bit stylized. I wanted the colours to really pop, particularly her hair. I forget all the steps I performed to get to this point, but I started with an auto-colour enhance that really captured my goal of making everything pop quite a bit more. Using the Colour Balancer I increased the value of red by quite a bit, making her hair shine quite a bit more but also spreading the sunset across the clouds quite a bit more. It may be too stylized for traditional photography but perfectly captures the colourful view I wanted to capture.",
  },
];

/**
 * Builds one photo section with the image, title, camera settings, and editing notes.
 * @param project the photo to display
 * @param onView called when the image is clicked to open it at full size
 * @returns the photo section element
 */
function PhotoStory({
  project,
  onView,
}: {
  project: PhotoInfo;
  onView: (project: PhotoInfo) => void;
}) {
  // Single-line version of the title, used for screen reader labels
  const title = project.title.replace("\n", " ");

  return (
    <article className="photo-story">
      <div className="story-number">{project.number}</div>

      {/*Clickable image that opens the full-size viewer*/}
      <div className="story-media">
        <button
          className="story-image"
          type="button"
          onClick={() => onView(project)}
          aria-label={`View ${title} at full size`}
        >
          <img src={project.image} alt={project.alt} loading="lazy" />
          <span className="image-view-label">View image</span>
        </button>
        <p className="image-hint">
          Click to expand <span>High resolution</span>
        </p>
      </div>

      {/*Photo type, title (split into lines), and camera settings*/}
      <div className="story-copy">
        <p className="eyebrow">{project.type}</p>
        <h2>
          {project.title.split("\n").map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h2>
        <p>{project.text}</p>
        {/*List of camera settings, showing "Not specified" if a value is missing*/}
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

      {/*Notes on the original and edited photo, with placeholder text if none are given*/}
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

/**
 * Pop-up viewer that shows the selected photo at full size over the page.
 * @param project the photo to show, or null when the viewer is closed
 * @param onClose called when the viewer should close
 * @returns the dialog element
 */
function ImageLightbox({
  project,
  onClose,
}: {
  project: PhotoInfo | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Opens the dialog when a photo is selected and closes it when the selection is cleared
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
  }, [project]);

  return (
    <dialog
      className="image-lightbox"
      ref={dialogRef}
      onCancel={onClose}
      onClose={onClose}
      // Closes the viewer when clicking the dark background outside the image
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      aria-label={project ? `${project.title.replace("\n", " ")} expanded image` : "Expanded image"}
    >
      {/*Only renders the image, close button, and caption when a photo is selected*/}
      {project && (
        <div className="lightbox-content">
          <button className="lightbox-close" type="button" onClick={onClose}>
            Close
          </button>
          <img src={project.image} alt={project.alt} />
          <p>
            <span>{project.number}</span>
            {project.title.replace("\n", " ")}
          </p>
        </div>
      )}
    </dialog>
  );
}

/**
 * Builds the photography page with the intro, every photo section, and the image viewer.
 * @returns the photography page element
 */
function Photography() {
  // The photo currently open in the full-size viewer (null when closed)
  const [selectedProject, setSelectedProject] = useState<PhotoInfo | null>(null);
  return (
    <main className="page inner-page">
      {/*Header for the page*/}
      <header className="page-header">
        <span>Photo Series</span>
        <span>October 2026</span>
      </header>

      {/*Intro section with the page title and a short description*/}
      <section className="inner-intro">
        <p className="eyebrow">Project</p>
        <h1>
          Photography
          <br />
          <em>Series.</em>
        </h1>
        <p className="intro-copy">
          Photo series consisting of a headshot, an aesthetic photo, and a passion photo, edited in GIMP.
        </p>
      </section>

      {/*Creates a section for each photo in the list*/}
      <div className="photo-projects">
        {photoProjects.map((project) => (
          <PhotoStory key={project.number} project={project} onView={setSelectedProject} />
        ))}
      </div>
      <ImageLightbox project={selectedProject} onClose={() => setSelectedProject(null)} />
    </main>
  );
}

export default Photography;