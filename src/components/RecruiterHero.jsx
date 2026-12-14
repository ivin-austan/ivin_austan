import { FaArrowRight, FaDownload, FaEnvelope, FaGithub, FaLinkedinIn, FaMapMarkerAlt } from "react-icons/fa";
import { DownloadResume } from "../utility_helper/DownloadResume";
import { profile } from "../data/portfolio";

export default function RecruiterHero() {
  return <section id="home" className="hero section-shell">
    <div className="hero-copy">
      <div className="availability"><i />{profile.availability}</div>
      <p className="eyebrow">{profile.name}</p>
      <h1>Full Stack<br /><span>Software Engineer</span></h1>
      <h2>{profile.stackLine}</h2>
      <p className="hero-intro">{profile.introduction}</p>
      <div className="hero-meta"><span><FaMapMarkerAlt />{profile.opportunityLocation}</span><span>Visa · {profile.visaStatus}</span><span>Notice · {profile.noticePeriod}</span></div>
      <div className="actions"><a className="button primary" href="#projects">Explore selected work <FaArrowRight /></a><button className="button secondary" onClick={DownloadResume}>Download resume <FaDownload /></button></div>
      <div className="social-links"><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a><a href={`mailto:${profile.email}`} aria-label="Email"><FaEnvelope /></a><span>Full-time · Part-time · Contract · Freelance</span></div>
    </div>
    <div className="hero-visual">
      <div className="portrait"><img src="/ivin_dev.png" alt="Ivin Prathish Austan A at his software engineering workspace" width="1372" height="1145" fetchPriority="high" /></div>
    </div>
  </section>;
}
