import Link from "next/link";

export default function HomePage() {
    return (
        <>
            {/* Hero Section */}
            <section className="hero-section">
                <div className="container hero-content">
                    <div className="hero-text">
                        <span className="hero-label">
                            YOUR CAREER STARTS HERE
                        </span>

                        <h1>
                            Build a Resume That
                            <span> Gets You Hired.</span>
                        </h1>

                        <p>
                            Create professional, ATS-friendly resumes in minutes.
                            Choose a template, add your experience, and download
                            your resume with ease.
                        </p>

                        <div className="hero-actions">
                            <Link href="/templates" className="primary-button">
                                Create My Resume →
                            </Link>

                            <Link href="/templates" className="secondary-button">
                                Explore Templates
                            </Link>
                        </div>

                        <div className="hero-trust">
                            ✓ Professional Templates
                            <span>✓ ATS-Friendly Designs</span>
                        </div>
                    </div>

                    <div className="hero-preview">
                        <div className="resume-card">
                            <div className="resume-top">
                                <h2>JOHN SMITH</h2>
                                <p>SOFTWARE DEVELOPER</p>
                                <hr />
                            </div>

                            <div className="resume-body">
                                <h3>PROFILE</h3>
                                <p>
                                    Results-driven professional with experience in
                                    software development and problem solving.
                                </p>

                                <h3>EXPERIENCE</h3>
                                <strong>Senior Software Developer</strong>
                                <p>ABC Technologies | 2022 - Present</p>

                                <ul>
                                    <li>Developed scalable web applications.</li>
                                    <li>Worked with cross-functional teams.</li>
                                    <li>Improved application performance.</li>
                                </ul>

                                <h3>EDUCATION</h3>
                                <strong>Bachelor of Technology</strong>
                                <p>Computer Science | 2018 - 2022</p>

                                <h3>SKILLS</h3>
                                <p>React · Next.js · TypeScript · Node.js</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <div className="section-heading">
                        <span>WHY RESUMECRAFT?</span>
                        <h2>Everything You Need to Build Your Resume</h2>
                        <p>Simple tools to help you create a professional resume.</p>
                    </div>

                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">📄</div>
                            <h3>Professional Templates</h3>
                            <p>
                                Choose from modern and professional resume designs.
                            </p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">⚡</div>
                            <h3>Easy Resume Builder</h3>
                            <p>
                                Add your information through a simple guided editor.
                            </p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">📥</div>
                            <h3>PDF Download</h3>
                            <p>
                                Download your completed resume in PDF format.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="steps-section">
                <div className="container">
                    <div className="section-heading">
                        <span>HOW IT WORKS</span>
                        <h2>Three Simple Steps</h2>
                    </div>

                    <div className="steps-grid">
                        <div className="step-card">
                            <span>01</span>
                            <h3>Choose a Template</h3>
                            <p>Select a resume design that suits your career.</p>
                        </div>

                        <div className="step-card">
                            <span>02</span>
                            <h3>Add Your Details</h3>
                            <p>Enter your personal details, skills and experience.</p>
                        </div>

                        <div className="step-card">
                            <span>03</span>
                            <h3>Download Your Resume</h3>
                            <p>Preview your resume and download your PDF.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="cta-section">
                <div className="container">
                    <h2>Ready to Build Your Professional Resume?</h2>
                    <p>Take the next step in your career today.</p>
                    <Link href="/templates" className="cta-button">
                        Start Building Now →
                    </Link>
                </div>
            </section>
        </>
    );
}
