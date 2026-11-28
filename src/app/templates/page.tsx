
import Link from "next/link";
import WebsiteLayout from "../../components/website/WebsiteLayout";

const templates = [
    {
        id: 1,
        name: "Professional",
        category: "Corporate",
        description: "A clean design for experienced professionals.",
        color: "#2563eb",
    },
    {
        id: 2,
        name: "Modern",
        category: "Creative",
        description: "A modern layout for creative professionals.",
        color: "#7c3aed",
    },
    {
        id: 3,
        name: "Minimal",
        category: "ATS Friendly",
        description: "Simple formatting for easy readability.",
        color: "#059669",
    },
    {
        id: 4,
        name: "Executive",
        category: "Corporate",
        description: "A polished design for leadership roles.",
        color: "#d97706",
    },
    {
        id: 5,
        name: "Classic",
        category: "Traditional",
        description: "A timeless resume format.",
        color: "#475569",
    },
    {
        id: 6,
        name: "Creative",
        category: "Creative",
        description: "Stand out with a distinctive design.",
        color: "#db2777",
    },
];

export default function TemplatesPage() {
    return (
        <WebsiteLayout>
            <section className="templates-section">
                <div className="container">
                    <div className="templates-heading">
                        <span>RESUME COLLECTION</span>
                        <h1>Choose Your Resume Template</h1>
                    <p>
                        Select a professional template and start building
                        your resume today.
                    </p>
                </div>

                <div className="templates-grid">
                    {templates.map((template) => (
                        <div className="template-card" key={template.id}>
                            <div className="template-preview">
                                <div
                                    className="template-document"
                                    style={{ borderTop: `5px solid ${template.color}` }}
                                >
                                    <div className="template-name">
                                        JOHN SMITH
                                    </div>

                                    <div
                                        className="template-line"
                                        style={{ background: template.color }}
                                    />

                                    <div className="template-heading">
                                        PROFESSIONAL SUMMARY
                                    </div>
                                    <div className="template-lines">
                                        <span />
                                        <span />
                                        <span />
                                    </div>

                                    <div className="template-heading">
                                        WORK EXPERIENCE
                                    </div>
                                    <div className="template-lines">
                                        <span />
                                        <span />
                                        <span />
                                        <span />
                                    </div>

                                    <div className="template-heading">
                                        EDUCATION
                                    </div>
                                    <div className="template-lines">
                                        <span />
                                        <span />
                                    </div>
                                </div>
                            </div>

                            <div className="template-info">
                                <div>
                                    <span className="template-category">
                                        {template.category}
                                    </span>
                                    <h3>{template.name}</h3>
                                    <p>{template.description}</p>
                                </div>

                                <Link
                                    href={`/builder?template=${template.id}`}
                                    className="template-button"
                                >
                                    Use Template →
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            </section>
        </WebsiteLayout>
    );
}
