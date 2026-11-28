
import Link from "next/link";
import WebsiteLayout from "../../../components/website/WebsiteLayout";

const values = [
    {
        number: "01",
        title: "Simplicity",
        description:
            "We believe creating a professional resume should be simple and accessible to everyone.",
    },
    {
        number: "02",
        title: "Professional Quality",
        description:
            "Our goal is to provide clean and professional resume designs for different career paths.",
    },
    {
        number: "03",
        title: "Career Growth",
        description:
            "We want to help job seekers present their skills and experience with confidence.",
    },
];

export default function AboutPage() {
    return (
        <WebsiteLayout>
            <section className="about-hero">
                <div className="container">
                    <span className="about-label">ABOUT RESUMECRAFT</span>

                    <h1>
                        Helping You Build a Resume
                        <span> That Opens Doors.</span>
                    </h1>

                    <p>
                        ResumeCraft is designed to make professional
                        resume creation simple, accessible and convenient.
                        Create your resume and take the next step in
                        your career journey.
                    </p>

                    <Link href="/templates" className="primary-button">
                        Explore Templates →
                    </Link>
                </div>
            </section>

            <section className="about-mission">
                <div className="container about-mission-grid">
                    <div className="about-mission-content">
                        <span>OUR MISSION</span>
                        <h2>Making Resume Creation Easier for Everyone</h2>
                        <p>
                            Building a resume can be challenging.
                            ResumeCraft aims to simplify the process
                            through professional templates and an
                            easy-to-use resume creation experience.
                        </p>
                        <p>
                            Whether you are starting your career or
                            looking for your next opportunity, our
                            platform is designed to help you present
                            your professional journey.
                        </p>
                    </div>

                    <div className="about-visual">
                        <div className="about-visual-card">
                            <div className="about-visual-top">
                                RESUMECRAFT
                            </div>
                            <div className="about-visual-line" />
                            <div className="about-visual-heading" />
                            <div className="about-visual-text" />
                            <div className="about-visual-text short" />
                            <div className="about-visual-heading" />
                            <div className="about-visual-text" />
                            <div className="about-visual-text" />
                            <div className="about-visual-text short" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="about-values">
                <div className="container">
                    <div className="section-heading">
                        <span>WHAT WE BELIEVE</span>
                        <h2>Our Core Values</h2>
                        <p>
                            The principles behind our resume-building platform.
                        </p>
                    </div>

                    <div className="about-values-grid">
                        {values.map((value) => (
                            <div className="about-value-card" key={value.number}>
                                <span>{value.number}</span>
                                <h3>{value.title}</h3>
                                <p>{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="about-cta">
                <div className="container">
                    <h2>Ready to Create Your Resume?</h2>
                    <p>
                        Choose a template and start building your
                        professional resume today.
                    </p>
                    <Link href="/templates" className="cta-button">
                        Get Started →
                    </Link>
                </div>
            </section>
        </WebsiteLayout>
    );
}
