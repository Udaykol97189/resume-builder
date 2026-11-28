
import Header from "./Header";
import Footer from "./Footer";

type WebsiteLayoutProps = {
    children: React.ReactNode;
};

export default function WebsiteLayout({
    children,
}: WebsiteLayoutProps) {
    return (
        <div className="website">
            <Header />

            <main className="website-main">
                {children}
            </main>

            <Footer />
        </div>
    );
}
