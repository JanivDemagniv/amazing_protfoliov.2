import Technolgy from "./components/Technolgy";
import Title from "./components/Title";
import styles from "./page.module.css";
import skills from "./data/skills";
import Timeline from "./components/Timeline";
import projects from "./data/projects";
import ImageSlider from "./components/ImageSlider";
import games from "./data/games";
import About from "./components/About";
import ContactForm from "./components/ContactForm";
import Work from "./components/Work";
import HeroLinks from "./components/HeroLinks";

export default function Home() {
  return (
    <div className={styles.main}>
      <Title
        title="Yaniv Romem"
        subtitle="Full Stack Developer · Shopify & Integrations · AI-first"
        src='./protfolioPic.jpg'
        alt='ProfilePic'
      />
      <HeroLinks />
      <Technolgy skills={skills} />
      <br />
      <About />
      <br />
      <Title
        title='Experience'
        subtitle='Production work for real clients'
        src='./projects.jpg'
        alt='experience'
      />
      <Work />
      <Title
        title='My Projects'
        subtitle='Full stack apps I built from scratch'
        src='./projects.jpg'
        alt='projects'
      />
      <Timeline events={projects} />
      <br />
      <Title
        title='Game Center'
        subtitle='Games I built with JavaScript and Python'
        src='./gamecenter.jpg'
        alt='gameCenter'
      />
      <ImageSlider slides={games} />
      <Title
        title='Contact Me'
        subtitle="Let's talk"
        src='./sendmail.jpeg'
        alt='send mail'
      />
      <ContactForm />
    </div>
  );
}
