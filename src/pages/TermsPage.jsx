import IntegrityBanner from '../components/IntegrityBanner';

export default function TermsPage() {
  return (
    <main className="legal-content">
      <h1>Terms of Service</h1>
      <p><em>Last updated: May 21, 2026</em></p>
      <IntegrityBanner prominent>
        AcademiScope does not write, rewrite, ghostwrite, or produce any text, data, or materials that a
        client will submit as their own original work. Services are limited to tutoring, consulting, editing
        of client-authored drafts, statistical processing, and educational guidance.
      </IntegrityBanner>
      <h2>1. Acceptance of Terms</h2>
      <p>By using AcademiScope services or this website, you agree to these Terms of Service.</p>
      <h2>2. Permitted Use</h2>
      <ul>
        <li><strong>Students</strong> must have explicit permission from their course syllabus, instructor, or institution before engaging third-party research support.</li>
        <li><strong>Professors and researchers</strong> must have institutional permission for external consulting on grants, publications, and student supervision.</li>
        <li>Clients remain solely responsible for all work submitted to academic or professional bodies.</li>
      </ul>
      <h2>3. Prohibited Conduct</h2>
      <p>The following are strictly forbidden:</p>
      <ul>
        <li>Requesting completion of assignments, exams, or dissertations for submission without personal authorship</li>
        <li>Requesting work intended to circumvent plagiarism detection systems</li>
        <li>Contract cheating or any misrepresentation of third-party work as one's own</li>
      </ul>
      <h2>4. Plagiarism Policy</h2>
      <p>We maintain a zero-tolerance policy toward plagiarism in our deliverables. We do not recycle student papers or sell pre-written content.</p>
      <h2>5. Payment & Milestones</h2>
      <p>Unless otherwise agreed, 50% of project fees are due at kickoff and 50% upon delivery. See our Refund Policy.</p>
      <h2>6. Contact</h2>
      <p>Questions: <a href="mailto:legal@academiscope.com">legal@academiscope.com</a></p>
    </main>
  );
}
