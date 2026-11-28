import WebsiteLayout from "../../../components/website/WebsiteLayout";

const sections = [
    {
        title: "1. Information We Collect",
        content: "Information provided by users may include names, contact details, employment history, education and other resume information.",
    },
    {
        title: "2. How We Use Information",
        content: "Information may be used to provide resume-building services, improve the platform and support users.",
    },
    {
        title: "3. Resume Information",
        content: "Users should review their resume information before saving, sharing or downloading their documents.",
    },
    {
        title: "4. Data Security",
        content: "We intend to implement appropriate safeguards to protect user information. Actual security measures will be documented before launch.",
    },
    {
        title: "5. Third-Party Services",
        content: "The platform may use third-party services for hosting, payments and other functionality. Applicable services will be identified in the final policy.",
    },
    {
        title: "6. Contact",
        content: "For privacy-related questions, contact privacy@resumecraft.com.",
    },
];

export default function PrivacyPage() {
    return (
        <WebsiteLayout>
            <section className="legal-section">
                <div className="container legal-container">
                    <div className="legal-heading">
                        <span>LEGAL INFORMATION</span>
                        <h1>Privacy Policy</h1>
                        <p>Last updated: To be confirmed</p>
                    </div>

                    {sections.map((section) => (
                        <div className="legal-content" key={section.title}>
                            <h2>{section.title}</h2>
                            <p>{section.content}</p>
                        </div>
                    ))}
                </div>
            </section>
        </WebsiteLayout>
    );
}
