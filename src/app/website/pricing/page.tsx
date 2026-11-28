
import Link from "next/link";
import WebsiteLayout from "../../../components/website/WebsiteLayout";

const plans = [
    {
        name: "Free",
        price: "₹0",
        description: "Get started with your resume.",
        features: [
            "Basic resume templates",
            "Resume editing",
            "Standard resume preview",
            "Basic PDF download",
        ],
        button: "Get Started",
        featured: false,
    },
    {
        name: "Professional",
        price: "₹199",
        description: "For professionals who want more.",
        features: [
            "All basic features",
            "Premium resume templates",
            "Multiple resume designs",
            "Advanced customization",
            "PDF downloads",
        ],
        button: "Choose Professional",
        featured: true,
    },
    {
        name: "Premium",
        price: "₹299",
        description: "Everything you need for your career.",
        features: [
            "All professional features",
            "All premium templates",
            "Unlimited resume creation",
            "Advanced customization",
            "Priority support",
        ],
        button: "Choose Premium",
        featured: false,
    },
];

export default function PricingPage() {
    return (
        <WebsiteLayout>
            <section className="pricing-section">
                <div className="container">

                    <div className="pricing-heading">
                        <span>OUR PRICING</span>
                        <h1>Choose the Right Plan</h1>
                        <p>
                            Start for free and upgrade when you need
                            more tools for your career.
                        </p>
                    </div>

                    <div className="pricing-grid">
                        {plans.map((plan) => (
                            <div
                                className={`pricing-card ${plan.featured ? "featured" : ""
                                    }`}
                                key={plan.name}
                            >
                                {plan.featured && (
                                    <span className="popular-badge">
                                        Most Popular
                                    </span>
                                )}

                                <h2>{plan.name}</h2>
                                <p>{plan.description}</p>

                                <div className="pricing-price">
                                    {plan.price}
                                    <span>/ one time</span>
                                </div>

                                <ul>
                                    {plan.features.map((feature) => (
                                        <li key={feature}>
                                            ✓ {feature}
                                        </li>
                                    ))}
                                </ul>

                                <Link
                                    href="/templates"
                                    className={
                                        plan.featured
                                            ? "pricing-button featured-button"
                                            : "pricing-button"
                                    }
                                >
                                    {plan.button}
                                </Link>
                            </div>
                        ))}
                    </div>

                </div>
            </section>
        </WebsiteLayout>
    );
}
