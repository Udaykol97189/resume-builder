import WebsiteLayout from "../../../components/website/WebsiteLayout";

const contactOptions = [
    {
        icon: "✉",
        title: "Email Support",
        description: "Contact our support team for assistance.",
        detail: "support@resumecraft.com",
    },
    {
        icon: "💬",
        title: "General Enquiries",
        description: "Have questions about our platform?",
        detail: "info@resumecraft.com",
    },
    {
        icon: "⏰",
        title: "Support Hours",
        description: "Our planned support availability.",
        detail: "Monday – Friday",
    },
];

export default function ContactPage() {
    return (
        <WebsiteLayout>
            <section className="contact-section">
                <div className="container">
                    <div className="contact-heading">
                        <span>CONTACT US</span>
                        <h1>How Can We Help You?</h1>
                        <p>
                            Have questions or need assistance?
                            Get in touch with our team.
                        </p>
                    </div>

                    <div className="contact-grid">
                        {contactOptions.map((item) => (
                            <div className="contact-card" key={item.title}>
                                <div className="contact-icon">{item.icon}</div>
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                                <strong>{item.detail}</strong>
                            </div>
                        ))}
                    </div>

                    <div className="contact-note">
                        <h2>We're Here to Help</h2>
                        <p>
                            Whether you have questions about resume
                            templates, pricing or using ResumeCraft,
                            our team is here to assist you.
                        </p>
                    </div>
                </div>
            </section>
        </WebsiteLayout>
    );
}
