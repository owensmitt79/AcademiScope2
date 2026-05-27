import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Icon from '../components/Icons';

export default function ServicesPage() {
  return (
    <main className="services-page">
      <PageHeader
        eyebrow="Expert Research Consulting"
        title="Instrument Design, Validation & Data Analysis Support"
        subtitle="Build research instruments that are academically sound, statistically valid, and ready for real results."
      />

      {/* Intro Section */}
      <section className="section">
        <div className="container">
          <div className="two-col align-center" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem', maxWidth: '900px', margin: '0 auto' }}>
            <div className="text-center">
              <p className="lead" style={{ fontSize: '1.2rem', lineHeight: '1.8', color: 'var(--navy-light)' }}>
                We help students, lecturers, researchers, and institutions design high-quality questionnaires, 
                interview guides, pilot instruments, and full data analysis plans for quantitative, qualitative, 
                and mixed-methods research.
              </p>
              <p style={{ fontSize: '1.05rem', color: 'var(--gray-700)', marginTop: '1rem' }}>
                Whether you are working on an undergraduate project, Master’s dissertation, PhD thesis, 
                journal article, or institutional study, we can help you move from a rough topic idea to a 
                well-structured, instrument-ready, and analysis-ready study.
              </p>
              <div style={{ marginTop: '2rem' }}>
                <a href="#intake" className="btn btn-navy">Get Started Today</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-title">
            <h2>What We Do</h2>
            <p>Tailored methodology and instrument development to align with your academic research goals.</p>
          </div>

          <div className="cards-grid cards-grid--3">
            <article className="card card--formal">
              <div className="card-icon" style={{ color: 'var(--accent)' }}>
                <Icon name="ruler" />
              </div>
              <h3>Questionnaire Design</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--gray-500)', marginBottom: '0.5rem' }}>For Quantitative Research</p>
              <p>We design structured, theory-driven, and context-appropriate questionnaires that capture the major variables in your study.</p>
              <ul>
                <li>Independent & dependent variables</li>
                <li>Mediators & moderators</li>
                <li>Constructs & subdimensions</li>
                <li>Respondent demographics</li>
                <li>Attitude, perception, & behavior</li>
              </ul>
              <p style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--navy)', fontWeight: '600' }}>
                Aligned with your problem statement, objectives, hypotheses, and theoretical framework.
              </p>
            </article>

            <article className="card card--formal">
              <div className="card-icon" style={{ color: 'var(--accent)' }}>
                <Icon name="book" />
              </div>
              <h3>Qualitative Interview Questions</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--gray-500)', marginBottom: '0.5rem' }}>For Qualitative Research</p>
              <p>We develop semi-structured interview questions, focus group prompts, and other qualitative tools aligned with your study purpose.</p>
              <ul>
                <li>Explore lived experiences</li>
                <li>Probe deeper into themes</li>
                <li>Align questions with theory</li>
                <li>Dissertation protocols</li>
              </ul>
              <p style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--navy)', fontWeight: '600' }}>
                Ensures qualitative protocols capture the underlying mechanisms of your study variables.
              </p>
            </article>

            <article className="card card--formal">
              <div className="card-icon" style={{ color: 'var(--accent)' }}>
                <Icon name="flask" />
              </div>
              <h3>Pilot Study Refinement</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--gray-500)', marginBottom: '0.5rem' }}>Empirical Instrument Testing</p>
              <p>A strong pilot study saves your main research from weak items, respondent confusion, or poor validity.</p>
              <ul>
                <li>Pilot-ready questionnaires</li>
                <li>Review wording & flow</li>
                <li>Identify weak/redundant items</li>
                <li>Refine scales & dimensions</li>
              </ul>
              <p style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--navy)', fontWeight: '600' }}>
                Empirically test and refine your metrics prior to full-scale deployment.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Data Analysis Services */}
      <section className="section">
        <div className="container">
          <div className="section-title">
            <h2>Data Analysis Services</h2>
            <p>From statistical coding to thematic modeling, we convert raw data into rigorous academic findings.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
            {/* Quantitative & Psychometrics */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }} className="two-col">
              <div className="card" style={{ borderLeft: '4px solid var(--navy)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                  <Icon name="chart" style={{ color: 'var(--navy)' }} />
                  <h3 style={{ margin: 0 }}>Quantitative Data Analysis</h3>
                </div>
                <p style={{ fontSize: '0.95rem' }}>
                  We analyze survey and test data using top statistical suites:
                  <span style={{ display: 'block', fontWeight: 'bold', margin: '0.5rem 0', color: 'var(--navy-light)' }}>
                    SPSS &bull; Jamovi &bull; JASP &bull; Python &bull; R &bull; SmartPLS &bull; Excel
                  </span>
                </p>
                <p style={{ fontSize: '0.9rem' }}>Our quantitative analysis services cover:</p>
                <ul style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.25rem', listStyleType: 'none', paddingLeft: 0 }}>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Coding & data screening</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Normality & descriptives</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Regression analysis</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Mediation & moderation</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Structural Equation Modeling</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; PLS-SEM (SmartPLS)</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Multi-group analysis</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Measurement invariance</li>
                </ul>
              </div>

              <div className="card" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                  <Icon name="shield" style={{ color: 'var(--accent)' }} />
                  <h3 style={{ margin: 0 }}>Psychometrics & Instrument Validation</h3>
                </div>
                <p style={{ fontSize: '0.95rem' }}>
                  We validate the statistical qualities of your measurement instruments using rigorous standards to ensure they are examiner-ready.
                </p>
                <p style={{ fontSize: '0.9rem' }}>We evaluate reliability and validity using:</p>
                <ul style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.25rem', listStyleType: 'none', paddingLeft: 0 }}>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; EFA & Confirmatory Factor Analysis (CFA)</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Cronbach’s Alpha</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Composite Reliability & rho_A</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Convergent & Discriminant validity</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Content & Criterion validity</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Common Method Bias checks</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Model fit indices assessment</li>
                </ul>
              </div>
            </div>

            {/* Qualitative & Mixed-Methods */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }} className="two-col">
              <div className="card" style={{ borderLeft: '4px solid var(--gold)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                  <Icon name="document" style={{ color: 'var(--gold)' }} />
                  <h3 style={{ margin: 0 }}>Qualitative Data Analysis</h3>
                </div>
                <p style={{ fontSize: '0.95rem' }}>
                  We support transcript and open-ended text analysis using dedicated tooling and approaches:
                  <span style={{ display: 'block', fontWeight: 'bold', margin: '0.5rem 0', color: 'var(--gold)' }}>
                    NVivo &bull; Manual Thematic Analysis &bull; Python NLP &bull; LDA Topic Modeling &bull; Hybrid Coding
                  </span>
                </p>
                <p style={{ fontSize: '0.9rem' }}>Our qualitative analysis support covers:</p>
                <ul style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.25rem', listStyleType: 'none', paddingLeft: 0 }}>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Transcript organization</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Coding framework setup</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Open & axial coding</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Theme & subtheme mapping</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Quote/excerpt integration</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Findings presentation</li>
                </ul>
              </div>

              <div className="card" style={{ borderLeft: '4px solid var(--success)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                  <Icon name="users" style={{ color: 'var(--success)' }} />
                  <h3 style={{ margin: 0 }}>Mixed-Methods Research</h3>
                </div>
                <p style={{ fontSize: '0.95rem' }}>
                  Combining quantitative and qualitative methods requires tight methodological coherence.
                </p>
                <p style={{ fontSize: '0.9rem' }}>We ensure mixed-methods integration through:</p>
                <ul style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.25rem', listStyleType: 'none', paddingLeft: 0 }}>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Quant/Qual instrument alignment</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Mapping hypotheses to metrics</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Triangulation analysis</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Methodology alignment tables</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Theme/statistics integration</li>
                  <li style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>&bull; Consistency check reviews</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Beyond Instrument Design Section */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-title">
            <h2>Beyond Instrument Design: Full Research Support</h2>
            <p>We provide full structural support around your research study, maintaining academic integrity.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            <div className="card card--formal">
              <h4 style={{ color: 'var(--navy)', marginBottom: '0.75rem' }}>Methodology Support</h4>
              <ul style={{ listStyleType: 'none', paddingLeft: 0 }}>
                <li style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>&bull; Research design selection and justification</li>
                <li style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>&bull; Sampling and sample size planning</li>
                <li style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>&bull; Data collection procedure documentation</li>
                <li style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>&bull; Reliability and validity reporting</li>
                <li style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>&bull; Trustworthiness and triangulation explanation</li>
              </ul>
            </div>

            <div className="card card--formal">
              <h4 style={{ color: 'var(--navy)', marginBottom: '0.75rem' }}>Results & Discussion Support</h4>
              <ul style={{ listStyleType: 'none', paddingLeft: 0 }}>
                <li style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>&bull; Chapter 4 results presentation (tables & charts)</li>
                <li style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>&bull; Chapter 5 discussion & interpretation</li>
                <li style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>&bull; Linkage to research questions & hypotheses</li>
                <li style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>&bull; Theoretical integration & contributions</li>
                <li style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>&bull; Limitations & recommendations mapping</li>
              </ul>
            </div>

            <div className="card card--formal">
              <h4 style={{ color: 'var(--navy)', marginBottom: '0.75rem' }}>Academic Polishing Support</h4>
              <ul style={{ listStyleType: 'none', paddingLeft: 0 }}>
                <li style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>&bull; Alignment of objectives, questions, & hypotheses</li>
                <li style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>&bull; Conceptual and methodological coherence</li>
                <li style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>&bull; APA-style reporting support (tables & figures)</li>
                <li style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>&bull; Strengthening academic tone and clarity</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Clients Choose Us & Who We Work With */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '3rem' }} className="two-col">
            <div>
              <h2 style={{ marginBottom: '1.5rem' }}>Why Clients Choose Us</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div>
                  <h4 style={{ margin: 0, color: 'var(--navy-light)' }}>We focus on alignment, not just analysis</h4>
                  <p style={{ fontSize: '0.95rem', color: 'var(--gray-700)', marginTop: '0.25rem' }}>
                    Many studies fail not because the topic is weak, but because the instruments, questions, frameworks, 
                    and analyses do not align properly. We ensure cohesion across all chapters.
                  </p>
                </div>
                <div>
                  <h4 style={{ margin: 0, color: 'var(--navy-light)' }}>We make your instrument fit your actual study</h4>
                  <p style={{ fontSize: '0.95rem', color: 'var(--gray-700)', marginTop: '0.25rem' }}>
                    We do not use generic templates carelessly. We develop and refine instruments that reflect the specific 
                    context, theory, and dimensions of your research.
                  </p>
                </div>
                <div>
                  <h4 style={{ margin: 0, color: 'var(--navy-light)' }}>We support academic quality</h4>
                  <p style={{ fontSize: '0.95rem', color: 'var(--gray-700)', marginTop: '0.25rem' }}>
                    Our work is aimed at helping you produce instruments and analyses that are theoretically grounded, 
                    statistically defensible, context-relevant, examiner-ready, and publication-friendly.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 style={{ marginBottom: '1.5rem' }}>Who We Work With</h2>
              <p style={{ marginBottom: '1.5rem', color: 'var(--gray-700)' }}>
                We support academic researchers at all stages of their research:
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div style={{ background: 'var(--gray-50)', padding: '1rem', borderRadius: 'var(--radius)' }}>
                  <strong style={{ display: 'block', color: 'var(--navy)' }}>Students</strong>
                  <span style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>Undergraduate and postgraduate students.</span>
                </div>
                <div style={{ background: 'var(--gray-50)', padding: '1rem', borderRadius: 'var(--radius)' }}>
                  <strong style={{ display: 'block', color: 'var(--navy)' }}>PhD Candidates</strong>
                  <span style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>Doctoral researchers working on complex dissertations.</span>
                </div>
                <div style={{ background: 'var(--gray-50)', padding: '1rem', borderRadius: 'var(--radius)' }}>
                  <strong style={{ display: 'block', color: 'var(--navy)' }}>Lecturers & Supervisors</strong>
                  <span style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>Faculty pursuing institutional studies or supervising research.</span>
                </div>
                <div style={{ background: 'var(--gray-50)', padding: '1rem', borderRadius: 'var(--radius)' }}>
                  <strong style={{ display: 'block', color: 'var(--navy)' }}>Journal Authors</strong>
                  <span style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>Independent researchers preparing publication manuscripts.</span>
                </div>
              </div>

              <div style={{ background: 'var(--navy)', color: 'var(--white)', padding: '1.5rem', borderRadius: 'var(--radius)', marginTop: '1.5rem' }}>
                <h4 style={{ color: 'var(--white)', marginBottom: '0.5rem', fontFamily: 'var(--font-sans)', fontWeight: 'bold' }}>Our Core Service Promise</h4>
                <p style={{ margin: 0, fontSize: '0.95rem', opacity: 0.9, fontStyle: 'italic' }}>
                  &ldquo;From idea to instrument. From data to defensible findings. We help you build research that can stand academic scrutiny.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expect From Us & Ready to Start CTA */}
      <section className="section section-alt" id="intake">
        <div className="container" style={{ maxWidth: '800px' }}>
          <div className="card" style={{ padding: '2.5rem', boxShadow: 'var(--shadow-lg)' }}>
            <h2 className="text-center" style={{ color: 'var(--navy)' }}>Ready to Work With Us?</h2>
            <p className="text-center" style={{ color: 'var(--gray-500)', marginBottom: '2rem' }}>
              Let us help you build a stronger study from the ground up.
            </p>

            <div style={{ marginBottom: '2rem' }}>
              <h4 style={{ marginBottom: '1rem', color: 'var(--navy-light)' }}>What You Can Expect From Us:</h4>
              <ul style={{ listStyleType: 'none', paddingLeft: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <li style={{ fontSize: '0.9rem', color: 'var(--gray-700)' }}>&bull; Clear and transparent communication</li>
                <li style={{ fontSize: '0.9rem', color: 'var(--gray-700)' }}>&bull; Academically sound instrument design</li>
                <li style={{ fontSize: '0.9rem', color: 'var(--gray-700)' }}>&bull; Careful and transparent data analysis</li>
                <li style={{ fontSize: '0.9rem', color: 'var(--gray-700)' }}>&bull; Meaningful statistical interpretation</li>
                <li style={{ fontSize: '0.9rem', color: 'var(--gray-700)' }}>&bull; Methodological consistency checks</li>
                <li style={{ fontSize: '0.9rem', color: 'var(--gray-700)' }}>&bull; Support tailored to your study level</li>
              </ul>
            </div>

            <div style={{ background: 'var(--gray-50)', padding: '1.5rem', borderRadius: 'var(--radius)', borderLeft: '4px solid var(--gold)', marginBottom: '2rem' }}>
              <p style={{ margin: 0, fontSize: '0.95rem', fontWeight: '600', color: 'var(--navy-dark)' }}>
                Need help with questionnaire design, pilot study refinement, interview questions, factor analysis, SEM/SmartPLS, NVivo thematic analysis, or full methodology and results support?
              </p>
            </div>

            <div className="text-center">
              <p style={{ marginBottom: '1.5rem' }}>
                Submit your project details via our project intake forms to receive a tailored methodology and analysis package.
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <Link to="/students#intake" className="btn btn-navy">Student Intake Form</Link>
                <Link to="/professors#intake" className="btn btn-outline" style={{ borderColor: 'var(--navy)', color: 'var(--navy)' }}>Faculty Intake Form</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
