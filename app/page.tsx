import Script from "next/script";

export default function Home() {
  return (
    <>
      <a className="skip" href="#projects">
        Skip to projects
      </a>
      <header>
        <div id="progress" aria-hidden="true"></div>
        <nav aria-label="Main navigation">
          <a className="brand" href="#top" aria-label="Mousom OS home">
            <i className="mark"></i>Mousom<span>.OS</span>
          </a>
          <div id="nav">
            <a href="#top" className="active">
              Home
            </a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#about">About</a>
            <a href="#credentials">Credentials</a>
          </div>
          <div className="tools">
            <button
              className="icon"
              data-icon="search"
              id="quick"
              aria-label="Quick access, Control K"
              title="Quick access (Ctrl K)"
            ></button>
            <a className="talk" href="#contact" data-icon="mail">
              Let’s talk
            </a>
            <button
              id="menu"
              className="icon"
              data-icon="menu"
              aria-label="Toggle navigation"
              aria-controls="nav"
              aria-expanded="false"
            ></button>
          </div>
        </nav>
      </header>
      <div id="atmosphere" aria-hidden="true">
        <div className="aurora"></div>
        <canvas id="field" aria-hidden="true"></canvas>
        <div className="lenses">
          <i></i>
          <i></i>
          <i></i>
        </div>
      </div>
      <main>
        <section id="top">
          <div className="intro">
            <div className="status">
              <i></i>Open to work
            </div>
            <h1>
              Mousom <span>Koley</span>
            </h1>
            <p className="roles">
              AI/ML Engineer <b>✦</b> Python Developer <b>✦</b> Data Analyst
            </p>
            <div className="actions">
              <a className="btn primary" href="#projects" data-icon="grid">
                View projects
              </a>
              <a
                className="btn"
                href="/resume/MOUSOM_OPTIMALRESUME.pdf"
                download="Mousom_Koley_Resume.pdf"
                data-icon="download"
              >
                Download résumé
              </a>
            </div>
            <div className="social">
              <a
                href="https://github.com/Mousam098"
                data-icon="github"
                aria-label="GitHub"
                title="GitHub"
              ></a>
              <a
                href="https://www.linkedin.com/in/mousom-koley-5b845a262/"
                data-icon="linkedin"
                aria-label="LinkedIn"
                title="LinkedIn"
              ></a>
              <a
                href="mailto:koleymousom098@gmail.com"
                data-icon="mail"
                aria-label="Email Mousom"
                title="Email"
              ></a>
            </div>
          </div>
          <div className="heroFoot">
            <div className="place" data-icon="pin">
              Kolkata, India
            </div>
            <a href="#projects" className="scroll">
              <i></i>Scroll to explore
            </a>
            <button
              id="motion"
              aria-label="Pause animation"
              title="Pause animation"
              className="icon"
            ></button>
          </div>
        </section>
        <section className="block" id="projects">
          <div className="wrap">
            <div className="sectionHead">
              <h2>
                Selected <span>projects</span>
              </h2>
              <div
                role="group"
                className="mode"
                aria-label="Project descriptions"
              >
                <button aria-pressed="true">Recruiter</button>
                <button aria-pressed="false">Developer</button>
              </div>
            </div>
            <div className="filters" role="group" aria-label="Filter projects">
              <button aria-pressed="true">All</button>
              <button>Generative AI</button>
              <button>Machine learning</button>
              <button>Data analytics</button>
              <button>Data engineering</button>
            </div>
            <div id="cards" aria-live="polite"></div>
            <button className="btn more" id="more" aria-expanded="false">
              Show all 10 projects
            </button>
          </div>
        </section>
        <section className="block" id="skills">
          <div className="wrap split">
            <div>
              <h2>
                Technical <span>skills</span>
              </h2>
              <p>
                Python is my starting point for most projects. I use SQL to
                model data, machine learning to test predictions and dashboards
                to share the results.
              </p>
            </div>
            <div className="lines">
              <details open>
                <summary>Programming &amp; APIs</summary>
                <p>
                  Python, SQL, C, HTML, CSS, JavaScript fundamentals, Flask,
                  FastAPI, Streamlit, Gradio and REST APIs.
                </p>
              </details>
              <details>
                <summary>Machine learning &amp; AI</summary>
                <p>
                  scikit-learn, TensorFlow, Keras, OpenCV, model evaluation,
                  data annotation, LiDAR workflows, Gemini, Groq, prompt
                  engineering and RAG fundamentals.
                </p>
              </details>
              <details>
                <summary>Analytics &amp; visualization</summary>
                <p>
                  pandas, NumPy, Matplotlib, Seaborn, Power BI, DAX, Power
                  Query, Tableau and Excel.
                </p>
              </details>
              <details>
                <summary>Databases &amp; deployment</summary>
                <p>
                  MySQL, Oracle SQL, Git, GitHub, Jupyter, AWS EC2 and S3,
                  Docker fundamentals, Render and Vercel.
                </p>
              </details>
            </div>
          </div>
        </section>
        <section className="block" id="about">
          <div className="wrap split">
            <div>
              <h2>
                About <span>me</span>
              </h2>
              <p>
                I’m Mousom, an IT graduate based in Kolkata. I like building
                tools that make a complicated task easier to understand, whether
                that’s solving a handwritten equation or finding patterns in
                employee turnover.
              </p>
              <p>
                I’m looking for my first full-time role in AI, Python
                development or data analytics. I’m open to relocation and hybrid
                or remote work.
              </p>
              <a
                className="btn"
                data-icon="download"
                href="/resume/MOUSOM_OPTIMALRESUME.pdf"
                download="Mousom_Koley_Resume.pdf"
              >
                Download résumé
              </a>
            </div>
            <div className="timeline" id="journey">
              <article>
                <small>2026 · Professional training</small>
                <h3>Data Analytics with Generative AI</h3>
                <p>Anudip Foundation, Centre of Excellence</p>
              </article>
              <article>
                <small>2022 – 2026 · Kolkata</small>
                <h3>B.Tech in Information Technology</h3>
                <p>
                  Government College of Engineering and Leather Technology ·
                  CGPA 7.48/10
                </p>
              </article>
              <article>
                <small>Hackathons &amp; community</small>
                <h3>Team projects and presentations</h3>
                <p>
                  Smart India Hackathon, ISRO Hackathon, DevNexus and Kshitij at
                  IIT Kharagpur.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section className="block" id="credentials">
          <div className="wrap split">
            <h2>
              Credentials <span>&amp; learning</span>
            </h2>
            <div className="lines">
              <details open>
                <summary>Completed learning</summary>
                <p>
                  Microsoft Azure Cloud Fundamentals, Power BI for Data
                  Analytics and SQL for Data Analysis.
                </p>
                <p>
                  Infosys Springboard courses in Design Thinking, Business
                  Communication and Time Management.
                </p>
              </details>
              <details>
                <summary>Learning plans</summary>
                <p>
                  IBM SkillsBuild AI fundamentals and prompt engineering,
                  followed by Oracle Cloud Infrastructure Foundations and AI
                  Foundations.
                </p>
              </details>
            </div>
          </div>
        </section>
        <section id="contact">
          <div className="wrap">
            <h2>
              Let’s <span>talk.</span>
            </h2>
            <p>Have a role or project in mind?</p>
            <a className="email" href="mailto:koleymousom098@gmail.com">
              koleymousom098@gmail.com
            </a>
            <button
              className="icon"
              data-icon="copy"
              id="copy"
              aria-label="Copy email address"
              title="Copy email address"
            ></button>
            <div id="feedback" role="status"></div>
            <div className="contactLinks">
              <a href="tel:+917602529076" data-icon="phone">
                +91 76025 29076
              </a>
              <a href="https://github.com/Mousam098" data-icon="github">
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/mousom-koley-5b845a262/"
                data-icon="linkedin"
              >
                LinkedIn
              </a>
            </div>
            <footer>
              © 2026 Mousom Koley<a href="#top">Back to top</a>
            </footer>
          </div>
        </section>
      </main>
      <dialog id="palette" aria-label="Quick access">
        <div className="dialogTop">
          <input
            id="query"
            placeholder="Search projects or pages"
            aria-label="Search projects or pages"
            autoComplete="off"
          />
          <button
            data-icon="close"
            className="icon"
            aria-label="Close search"
          ></button>
        </div>
        <div id="results"></div>
      </dialog>
      <Script src="/portfolio.js" strategy="afterInteractive" />
    </>
  );
}
