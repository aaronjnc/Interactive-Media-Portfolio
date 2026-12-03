/**
 * This script is for the main page of the website as well as the header and footer.
 * By: Aaron King
 */

//import the different pages, pictures, and page navigation elements
import './index.css';
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import headshot from "./assets/Headshot_Thumbnail.png";
import aesthetic from "./assets/Aesthetic_Thumbnail.png";
import PhotoProject from "./Pages/PhotoProject";
import Contact from "./Pages/Contact";
import VideoProject from "./Pages/VideoProject";
import Reflection from "./Pages/Reflection";
import logo from "./assets/Cheetah_Logo.jpeg";
import video_shoot from "./assets/Video_Shoot.jpeg";

/**
 * Script to create the home page of the website
 * @returns the home page element
 */
function HomePage() {
  return (
    <>
    <main>
      <div className="page home-page">

        {/*Header for the page*/}
        <header className="page-header">
          <span>Portfolio</span>
          <span>Based in Limerick, IE</span>
        </header>

        {/*Hero section of the page showing my name, picture, and role */}
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Independent creative</p>
            <h1>
              Aaron <span>King</span>
            </h1>
            <p className="role">Technical Experience Designer</p>
          </div>
          {/*Headshot with a coloured block behind it*/}
          <figure className="portrait-wrap">
            <div className="portrait-accent" />
            <img src={headshot}/>
          </figure>
        </section>

        {/*Shows the three different projects, servers as quick link and visual guide */}
        <section className="selected-section">
          <div className="section-heading">
            <h2>
              Featured Projects
            </h2>
          </div>
          <div className="project-list">

            {/*Photo series project card */}
            <button className="project-card wide">
              <div className="project-image">
                <img src={aesthetic}/>
                <NavLink to="/photo-project" className="view-pill">
                  View project
                </NavLink>
              </div>
              <div className="project-meta">
                <h3>Photo Series</h3>
              </div>
            </button>

            {/*Video production project card*/}
            <button className="project-card">
              <div className="project-image">
                <img src={logo}/>
                <NavLink to="/video-project" className="view-pill">
                  View project
                </NavLink>
              </div>
              <div className="project-meta">
                <h3>Video Project</h3>
              </div>
            </button>

            {/*Video blog project card*/}
            <button className="project-card film-card">
              <div className="project-image">
                <img src={video_shoot}/>
                <NavLink to="/reflection" className="view-pill">
                  View project
                </NavLink>
              </div>
              <div className="project-meta">
                <h3>Video Report</h3>
              </div>
            </button>
          </div>
        </section>
      </div>
    </main>
    </>
  );
}

/**
 * Puts together the header, footer, and the open page to be shown on the website
 * @returns the full website with navigation and the current page
 */
function App() {
  return (
    <>
    {/*BrowserRouter lets the site change pages without reloading*/}
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      {/*Sidebar is used for the header (on the side of the screen)*/}
      <aside className="sidebar">
        {/*Navlinks are the interactable buttons you click on to navigate to new pages*/}
        <nav aria-label="Portfolio navigation">
          <NavLink to="/" className="navLink">HOME</NavLink>
          <NavLink to="/photo-project" className="navLink">PHOTOGRAPHY</NavLink>
          <NavLink to="/video-project" className="navLink">VIDEOGRAPHY</NavLink>
          <NavLink to="/reflection" className="navLink">REFLECTION</NavLink>
          <NavLink to="/contact" className="navLink">CONTACT</NavLink>
        </nav>
      </aside>

      {/*Sets up the routes to allow for page navigation*/}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/photo-project" element={<PhotoProject />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/video-project" element={<VideoProject />} />
        <Route path="/reflection" element={<Reflection />} />
      </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;