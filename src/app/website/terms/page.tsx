import WebsiteLayout from "../../../components/website/WebsiteLayout";

const sections = [
    {
        title: "1. Acceptance of Terms",
        content: "By accessing or using ResumeCraft, users agree to comply with the applicable terms and conditions.",
    },
    {
        title: "2. Platform Usage",
        content: "Users are responsible for providing accurate information and using the platform for lawful purposes.",
    },
    {
        title: "3. User Content",
        content: "Users retain responsibility for the personal and professional information they enter into their resumes.",
    },
    {
        title: "4. Pricing and Payments",
        content: "Any paid services, pricing and payment conditions will be communicated before commercial services are launched.",
    },
    {
        title: "5. Intellectual Property",
        content: "The platform's original branding, software and protected design materials may not be copied or redistributed without authorization.",
    },
    {
        title: "6. Changes to Terms",
        content: "These terms may be updated as the platform and its services evolve.",
    },
];

export default function TermsPage() {
    return (
        <WebsiteLayout>
            <section className="legal-section">
                <div className="container legal-container">
                    <div className="legal-heading">
                        <span>LEGAL INFORMATION</span>
                        <h1>Terms & Conditions</h1>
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
