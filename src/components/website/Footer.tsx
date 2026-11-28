import Link from "next/link";

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="container footer-content">
                <div>
                    © 2026 ResumeCraft. All rights reserved.
                </div>

                <div className="footer-links">
                    <Link href="/website/about">About</Link>
                    <Link href="/website/pricing">Pricing</Link>
                    <Link href="/templates">Templates</Link>
                    <Link href="/website/contact">Contact</Link>
                    <Link href="/website/faq">FAQ</Link>
                    <Link href="/website/privacy">Privacy</Link>
                    <Link href="/website/terms">Terms</Link>
                </div>
            </div>
        </footer>
    );
}
