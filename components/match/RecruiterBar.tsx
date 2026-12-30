// Recruiter shortcut bar near the hero (Dec 30, 2026). Static, no JavaScript.
import '@/app/recruiter-match.css';

export default function RecruiterBar() {
  return (
    <aside className="rb" aria-label="For recruiters">
      <div className="rb-in">
        <p className="rb-facts">
          <span className="rb-k">For recruiters</span>
          <span>Datacenter Technician at Akkodis, on assignment at Google</span>
          <span>Arlington, VA</span>
          <span>Available within a few weeks</span>
          <span>US citizen</span>
        </p>
        <div className="rb-links">
          <a href="/Jeffrey-Gomez-resume.pdf">Résumé</a>
          <a href="/one-page/">One-page</a>
          <a href="#contact">Contact</a>
          <a href="/match/">Job match</a>
        </div>
      </div>
    </aside>
  );
}
