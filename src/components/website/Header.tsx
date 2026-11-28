
import Link from "next/link";

export default function Header() {
    return (
        <header className="site-header">
            <div className="container header-content">
                <Link href="/" className="logo">
                    Resume<span>Craft</span>
                </Link>

                <nav className="navigation">
                    <Link href="/">Home</Link>
                    <Link href="/templates">Templates</Link>
                    <Link href="/website/pricing">Pricing</Link>
                    <Link href="/website/about">About</Link>
                </nav>

                <Link href="/templates" className="header-button">
                    Create Resume →
                </Link>
            </div>
        </header>
    );
}
