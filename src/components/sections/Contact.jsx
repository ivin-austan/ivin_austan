import { useState } from "react";
import { FaCopy, FaEnvelope } from "react-icons/fa";
import { profile } from "../../data/portfolio";
import { DownloadResume } from "../../utility_helper/DownloadResume";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" className="section section-shell">
      <div className="contact-card">
        <p className="eyebrow">Let&apos;s work together</p>
        <h2>Looking for an engineer who can take ownership?</h2>
        <p>
          I am open to full-time, part-time, contract and freelance opportunities
          in Full Stack, Frontend and Software Engineering. I also welcome
          collaborations with companies building meaningful products and
          opportunities to mentor developers. If my experience aligns with your
          team or initiative, I would be glad to discuss how I can contribute.
        </p>
        <div className="contact-details">
          <span>{profile.opportunityLocation}</span>
          <span>Visa: {profile.visaStatus}</span>
          <span>Notice: {profile.noticePeriod}</span>
          <span>{profile.relocation}</span>
          <span>{profile.workPreference}</span>
          <span>{profile.collaboration}</span>
          <span>{profile.mentoring}</span>
        </div>
        <div className="actions">
          <a className="button primary" href={`mailto:${profile.email}`}>
            <FaEnvelope /> Start a conversation
          </a>
          <button className="button secondary" onClick={copyEmail}>
            <FaCopy /> {copied ? "Email copied" : profile.email}
          </button>
          <button className="button ghost" onClick={DownloadResume}>
            Review my resume
          </button>
        </div>
      </div>
    </section>
  );
}
