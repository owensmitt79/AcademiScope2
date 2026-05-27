import { Link } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader';
import TrustBadge from '../components/TrustBadge';
import Forum from '../components/Forum';
import MilestoneBox from '../components/MilestoneBox';
import Icon from '../components/Icons';
import CredentialsSection from '../components/CredentialsSection';

export default function HomePage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero hero--formal">
        <div className="container">
          <p className="hero-eyebrow">FOR ACADEMIC RESEARCH</p>
          <h1>
            Instrument Design, Validation <br />
            &amp; Data Analysis Support
          </h1>
          <p className="hero-subtitle">
            Build research instruments that are academically sound, statistically valid, and ready for real results. 
            We help students, lecturers, researchers, and institutions design high-quality questionnaires, 
            interview guides, pilot instruments, and full data analysis plans.
          </p>
          <div className="hero-buttons">
            <Link to="/students#intake" className="btn btn-primary">Student Intake</Link>
            <Link to="/professors#intake" className="btn btn-outline">Faculty Intake</Link>
            <Link to="/services" className="btn btn-outline">View All Services</Link>
          </div>
          <ul className="trust-list">
            <li><Icon name="graduation" className="trust-list__icon" /> PhD-level statisticians</li>
            <li><Icon name="check" className="trust-list__icon" /> Methodological alignment</li>
            <li><Icon name="lock" className="trust-list__icon" /> Confidentially secure</li>
          </ul>
        </div>
      </section>

      {/* Intro text */}
      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '850px', margin: '0 auto', textAlign: 'center' }}>
            <p className="lead" style={{ fontSize: '1.25rem', lineHeight: '1.8', color: 'var(--navy)' }}>
              Whether you are working on an undergraduate project, Master’s dissertation, PhD thesis, 
              journal article, or institutional study, we can help you move from a rough topic idea to a 
              well-structured, instrument-ready, and analysis-ready study.
            </p>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="section section-alt">
        <div className="container">
          <SectionHeader
            eyebrow="What We Do"
            title="Academic Instrument Design & Refinement"
            subtitle="We ensure your research instruments capture the precise variables needed for sound findings."
          />

          <div className="cards-grid cards-grid--3">
            <article className="card card--formal">
              <div className="card-icon" style={{ color: 'var(--accent)' }}>
                <Icon name="ruler" />
              </div>
              <h3>Questionnaire Design</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--gray-500)', marginBottom: '0.5rem' }}>Quantitative Research</p>
              <p>We design structured, theory-driven, and context-appropriate questionnaires that capture the major variables in your study.</p>
              <ul>
                <li>Independent & dependent variables</li>
                <li>Mediators & moderators</li>
                <li>Constructs & subdimensions</li>
                <li>Attitude, perception, & behavior measures</li>
                <li>Respondent profiling & demographics</li>
              </ul>
              <p style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--navy-light)', fontWeight: '600' }}>
                Aligned with topic, problem statement, objectives, research questions, hypotheses, and frameworks.
              </p>
            </article>

            <article className="card card--formal">
              <div className="card-icon" style={{ color: 'var(--accent)' }}>
                <Icon name="book" />
              </div>
              <h3>Interview Questions</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--gray-500)', marginBottom: '0.5rem' }}>Qualitative Research</p>
              <p>We develop semi-structured interview questions, focus group prompts, and other qualitative tools aligned with your study purpose.</p>
              <ul>
                <li>Explore lived experiences & perceptions</li>
                <li>Probe deeper into themes & mechanisms</li>
                <li>Align interview questions with constructs</li>
                <li>Strong protocols for thesis & dissertation</li>
              </ul>
              <p style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--navy-light)', fontWeight: '600' }}>
                Ensures qualitative methods capture the underlying depth of the subject matter.
              </p>
            </article>

            <article className="card card--formal">
              <div className="card-icon" style={{ color: 'var(--accent)' }}>
                <Icon name="flask" />
              </div>
              <h3>Pilot Study Instruments</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--gray-500)', marginBottom: '0.5rem' }}>Development & Refinement</p>
              <p>A strong pilot study saves your main study from weak items, confusion, or poor validity.</p>
              <ul>
                <li>Design pilot-ready questionnaires & guides</li>
                <li>Review clarity, wording, & response flow</li>
                <li>Identify weak or redundant items</li>
                <li>Improve scale balance & item relevance</li>
              </ul>
              <p style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--navy-light)', fontWeight: '600' }}>
                Ideal for researchers wanting instruments that are empirically tested and refined.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Credentials & Verification */}
      <CredentialsSection />

      {/* Data Analysis Services */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Analysis Suite"
            title="Comprehensive Data Analysis Services"
            subtitle="We do not stop at software outputs. We help you interpret the results academically and present them clearly."
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
            <div className="two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
              <div className="card" style={{ borderTop: '4px solid var(--navy)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                  <Icon name="chart" style={{ color: 'var(--navy)' }} />
                  <h3 style={{ margin: 0 }}>Quantitative Data Analysis</h3>
                </div>
                <p style={{ fontSize: '0.95rem', color: 'var(--gray-700)' }}>
                  We analyze survey and test data using: <strong>SPSS, Jamovi, JASP, Python, R, SmartPLS, and Excel</strong>, depending on your study design.
                </p>
                <ul style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.25rem', listStyleType: 'none', paddingLeft: 0 }}>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Coding & screening</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Descriptive statistics</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Regression analysis</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Mediation & moderation</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; PLS-SEM / SEM</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Hypothesis testing</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Multicollinearity checks</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Invariance testing</li>
                </ul>
              </div>

              <div className="card" style={{ borderTop: '4px solid var(--accent)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                  <Icon name="shield" style={{ color: 'var(--accent)' }} />
                  <h3 style={{ margin: 0 }}>Instrument Validation</h3>
                </div>
                <p style={{ fontSize: '0.95rem', color: 'var(--gray-700)' }}>
                  We validate the statistical quality of your measurement tools through rigorous psychometric testing.
                </p>
                <ul style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.25rem', listStyleType: 'none', paddingLeft: 0 }}>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; EFA & CFA factor analysis</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Cronbach’s Alpha</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Composite Reliability & rho_A</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Convergent & Discriminant validity</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Model fit assessment</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Common method bias checks</li>
                </ul>
              </div>
            </div>

            <div className="two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
              <div className="card" style={{ borderTop: '4px solid var(--gold)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                  <Icon name="document" style={{ color: 'var(--gold)' }} />
                  <h3 style={{ margin: 0 }}>Qualitative Data Analysis</h3>
                </div>
                <p style={{ fontSize: '0.95rem', color: 'var(--gray-700)' }}>
                  We support interview and open-ended response analysis using: <strong>NVivo, manual thematic, Python-based text tools, and LDA</strong>.
                </p>
                <ul style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.25rem', listStyleType: 'none', paddingLeft: 0 }}>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Transcript organization</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Coding framework setup</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Axial & thematic coding</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Excerpts & quotes integration</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Mixed-methods integration</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Findings presentation</li>
                </ul>
              </div>

              <div className="card" style={{ borderTop: '4px solid var(--success)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                  <Icon name="users" style={{ color: 'var(--success)' }} />
                  <h3 style={{ margin: 0 }}>Mixed-Methods Integration</h3>
                </div>
                <p style={{ fontSize: '0.95rem', color: 'var(--gray-700)' }}>
                  We help integrate both quantitative and qualitative methods together coherently.
                </p>
                <ul style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.25rem', listStyleType: 'none', paddingLeft: 0 }}>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Instrument alignment</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Mapping hypotheses</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Triangulation analysis</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Methodology alignment tables</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Chapter consistency checks</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Themes & stats merging</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Beyond Instrument Design Section */}
      <section className="section section-alt">
        <div className="container">
          <SectionHeader
            eyebrow="Full Support"
            title="Beyond Instrument Design: Full Research Support"
            subtitle="We assist with the academic structure surrounding your study from methodology design to final polish."
          />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            <div className="card card--formal">
              <h4 style={{ color: 'var(--navy)', marginBottom: '0.75rem' }}>Methodology Support</h4>
              <ul style={{ listStyleType: 'none', paddingLeft: 0 }}>
                <li style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--gray-700)' }}>&bull; Design selection & justification</li>
                <li style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--gray-700)' }}>&bull; Sampling & sample size planning</li>
                <li style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--gray-700)' }}>&bull; Pilot study planning</li>
                <li style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--gray-700)' }}>&bull; Reliability/validity reporting</li>
                <li style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--gray-700)' }}>&bull; Trustworthiness documentation</li>
              </ul>
            </div>

            <div className="card card--formal">
              <h4 style={{ color: 'var(--navy)', marginBottom: '0.75rem' }}>Results & Discussion Support</h4>
              <ul style={{ listStyleType: 'none', paddingLeft: 0 }}>
                <li style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--gray-700)' }}>&bull; Chapter 4 results presentation</li>
                <li style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--gray-700)' }}>&bull; Chapter 5 discussion & interpretation</li>
                <li style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--gray-700)' }}>&bull; Linkage to questions & hypotheses</li>
                <li style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--gray-700)' }}>&bull; Theoretical integration & contributions</li>
                <li style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--gray-700)' }}>&bull; Limitations & future recommendations</li>
              </ul>
            </div>

            <div className="card card--formal">
              <h4 style={{ color: 'var(--navy)', marginBottom: '0.75rem' }}>Academic Polishing Support</h4>
              <ul style={{ listStyleType: 'none', paddingLeft: 0 }}>
                <li style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--gray-700)' }}>&bull; Coherence check of questions & objectives</li>
                <li style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--gray-700)' }}>&bull; Conceptual and methodological coherence</li>
                <li style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--gray-700)' }}>&bull; APA-style reporting support</li>
                <li style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--gray-700)' }}>&bull; Tables, figures, and interpretation layout</li>
                <li style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--gray-700)' }}>&bull; Strengthening academic tone & clarity</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us & Who We Work With */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }} className="two-col">
            <div>
              <h2 style={{ marginBottom: '1.5rem', fontFamily: 'var(--font-serif)' }}>Why Clients Choose Us</h2>
              
              <h4 style={{ color: 'var(--navy)', marginBottom: '0.25rem' }}>We focus on alignment, not just analysis</h4>
              <p style={{ fontSize: '0.95rem', color: 'var(--gray-700)', marginBottom: '1.5rem' }}>
                Many studies fail not because the topic is weak, but because the instruments, questions, frameworks, and analyses do not align properly. 
                We ensure strong alignment among topic, objectives, questions, constructs, and findings.
              </p>

              <h4 style={{ color: 'var(--navy)', marginBottom: '0.25rem' }}>We make your instrument fit your actual study</h4>
              <p style={{ fontSize: '0.95rem', color: 'var(--gray-700)', marginBottom: '1.5rem' }}>
                We do not use generic templates carelessly. We develop and refine instruments that reflect the specific context, theory, and dimensions of your research.
              </p>

              <h4 style={{ color: 'var(--navy)', marginBottom: '0.25rem' }}>We support academic quality</h4>
              <p style={{ fontSize: '0.95rem', color: 'var(--gray-700)' }}>
                Our work is aimed at helping you produce instruments and analyses that are theoretically grounded, statistically defensible, context-relevant, examiner-ready, and publication-friendly.
              </p>
            </div>

            <div>
              <h2 style={{ marginBottom: '1.5rem', fontFamily: 'var(--font-serif)' }}>Who We Work With</h2>
              <ul style={{ listStyleType: 'none', paddingLeft: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <li style={{ background: 'var(--gray-50)', padding: '1rem', borderRadius: 'var(--radius)' }}>
                  <strong style={{ display: 'block', color: 'var(--navy)' }}>Students</strong>
                  <span style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>Undergraduate and postgraduate researchers.</span>
                </li>
                <li style={{ background: 'var(--gray-50)', padding: '1rem', borderRadius: 'var(--radius)' }}>
                  <strong style={{ display: 'block', color: 'var(--navy)' }}>PhD Candidates</strong>
                  <span style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>Doctoral thesis and dissertation candidates.</span>
                </li>
                <li style={{ background: 'var(--gray-50)', padding: '1rem', borderRadius: 'var(--radius)' }}>
                  <strong style={{ display: 'block', color: 'var(--navy)' }}>Lecturers & Supervisors</strong>
                  <span style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>Faculty members and academic guides.</span>
                </li>
                <li style={{ background: 'var(--gray-50)', padding: '1rem', borderRadius: 'var(--radius)' }}>
                  <strong style={{ display: 'block', color: 'var(--navy)' }}>Journal Authors</strong>
                  <span style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>Independent researchers and manuscript authors.</span>
                </li>
              </ul>
              <div style={{ marginTop: '1rem', background: 'var(--gray-50)', padding: '1rem', borderRadius: 'var(--radius)', borderLeft: '4px solid var(--gold)' }}>
                <strong style={{ display: 'block', color: 'var(--navy)' }}>Institutions & Education Consultants</strong>
                <span style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>Broad academic studies and curriculum advisors.</span>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Milestone box */}
      <section className="section">
        <div className="container">
          <SectionHeader eyebrow="Billing" title="Milestone-Based Engagement" subtitle="Transparent fees. No hidden charges." />
          <MilestoneBox />
          <p className="lead text-center">
            <Link to="/pricing">View published rates</Link> for methodology consults, analysis packages, and literature support.
          </p>
        </div>
      </section>

      {/* Promise & What You Can Expect */}
      <section className="section section-alt">
        <div className="container" style={{ maxWidth: '800px' }}>
          <div className="card" style={{ padding: '2.5rem', boxShadow: 'var(--shadow-lg)' }}>
            <h2 className="text-center" style={{ color: 'var(--navy)' }}>What You Can Expect From Us</h2>
            <ul style={{ listStyleType: 'none', paddingLeft: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', margin: '1.5rem 0' }}>
              <li style={{ fontSize: '0.9rem', color: 'var(--gray-700)' }}>&bull; Clear and structured communication</li>
              <li style={{ fontSize: '0.9rem', color: 'var(--gray-700)' }}>&bull; Academically sound instrument design</li>
              <li style={{ fontSize: '0.9rem', color: 'var(--gray-700)' }}>&bull; Careful and transparent data analysis</li>
              <li style={{ fontSize: '0.9rem', color: 'var(--gray-700)' }}>&bull; Meaningful statistical interpretation</li>
              <li style={{ fontSize: '0.9rem', color: 'var(--gray-700)' }}>&bull; Methodological consistency checks</li>
              <li style={{ fontSize: '0.9rem', color: 'var(--gray-700)' }}>&bull; Support tailored to your field & level</li>
            </ul>
            <p className="text-center" style={{ fontSize: '1rem', fontStyle: 'italic', color: 'var(--navy)', fontWeight: '600' }}>
              We help you go beyond &ldquo;just having a questionnaire&rdquo; to having a research instrument that truly works.
            </p>
            <div style={{ marginTop: '2rem', padding: '1rem', background: 'var(--navy)', color: 'var(--white)', borderRadius: 'var(--radius)', textAlign: 'center' }}>
              <h4 style={{ color: 'var(--white)', marginBottom: '0.25rem' }}>Our Core Service Promise</h4>
              <p style={{ margin: 0, fontSize: '0.95rem' }}>
                &ldquo;From idea to instrument. From data to defensible findings. We help you build research that can stand academic scrutiny.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ready to Work With Us Section */}
      <section className="section" id="intake-cta">
        <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', marginBottom: '1rem' }}>Ready to Work With Us?</h2>
          <p style={{ color: 'var(--gray-700)', marginBottom: '1.5rem' }}>
            Need help with questionnaire design, pilot study refinement, interview questions, factor analysis, SEM/SmartPLS, NVivo thematic analysis, or full methodology and results support?
          </p>
          <p style={{ fontSize: '1.05rem', color: 'var(--navy)', fontWeight: '600', marginBottom: '2rem' }}>
            Let us help you build a stronger study from the ground up. Contact us today to get started. We are ready to support your project, dissertation, thesis, manuscript, or institutional study with professional services.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
            <Link to="/students#intake" className="btn btn-navy">Student Intake Form</Link>
            <Link to="/professors#intake" className="btn btn-secondary">Faculty Intake Form</Link>
          </div>
        </div>
      </section>

      {/* Community Forum */}
      <section className="section section-alt">
        <div className="container">
          <SectionHeader
            eyebrow="Community"
            title="Research Methodology Forum"
            subtitle="Post questions anonymously. Moderated for academic integrity."
          />
          <Forum showForm={false} />
          <p className="text-center mt-2">
            <Link to="/resources#forum" className="btn btn-navy">View Forum</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
