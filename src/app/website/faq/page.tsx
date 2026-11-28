import WebsiteLayout from "../../../components/website/WebsiteLayout";

const faqs = [
    {
        question: "What is ResumeCraft?",
        answer: "ResumeCraft is a platform designed to help users create professional resumes using ready-made templates.",
    },
    {
        question: "How do I create a resume?",
        answer: "Visit the templates page, select a resume design and start the resume creation process.",
    },
    {
        question: "Are the resume templates ATS-friendly?",
        answer: "Some templates are designed with ATS readability in mind. Check the individual template details before choosing.",
    },
    {
        question: "Can I download my resume?",
        answer: "Resume downloads will be available through the resume builder functionality.",
    },
    {
        question: "Can I create multiple resumes?",
        answer: "Multiple resume creation will depend on the features included in your selected plan.",
    },
    {
        question: "Do I need an account?",
        answer: "Account requirements will depend on the final resume creation and saving functionality.",
    },
];

export default function FAQPage() {
    return (
        <WebsiteLayout>
            <section className="faq-section">
                <div className="container">
                    <div className="faq-heading">
                        <span>HELP CENTER</span>
                        <h1>Frequently Asked Questions</h1>
                        <p>
                            Find answers to common questions about ResumeCraft.
                        </p>
                    </div>

                    <div className="faq-list">
                        {faqs.map((faq, index) => (
                            <div className="faq-card" key={index}>
                                <h3>{faq.question}</h3>
                                <p>{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </WebsiteLayout>
    );
}
