import BuilderHeader from "../../components/builder/BuilderHeader";
import ResumeWorkspace from "./ResumeWorkspace";

type BuilderContentProps = {
    searchParams: Promise<{
        template?: string;
    }>;
};

export default async function BuilderContent({
    searchParams,
}: BuilderContentProps) {
    const params = await searchParams;
    const template = params?.template || "professional";

    return (
        <main className="min-h-screen bg-gray-100">
            <BuilderHeader templateName={template} />
            <ResumeWorkspace />
            {/* <section className="mx-auto max-w-[1600px] p-6">
                <div className="rounded-xl border border-gray-200 bg-white p-8">
                    <h2 className="text-xl font-semibold text-gray-900">
                        Start Building Your Resume
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                        Selected Template: {template}
                    </p>

                    <p className="mt-2 text-sm text-gray-500">
                        Your resume editing workspace will appear here.
                    </p>
                </div>
            </section> */}
        </main>
    );
}
