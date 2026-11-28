import BuilderHeader from "../components/builder/BuilderHeader";

type BuilderPageProps = {
    searchParams: {
        template?: string;
    };
};

export default function BuilderPage({
    searchParams,
}: BuilderPageProps) {
    const template = searchParams?.template || "professional";

    return (
        <main className="min-h-screen bg-gray-100">
            <BuilderHeader templateName={template} />

            <section className="mx-auto max-w-[1600px] p-6">
                <div className="rounded-xl border border-gray-200 bg-white p-8">
                    <h2 className="text-xl font-semibold text-gray-900">
                        Start Building Your Resume
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                        Your resume editing workspace will appear here.
                    </p>
                </div>
            </section>
        </main>
    );
}
