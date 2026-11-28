import { Suspense } from "react";
import BuilderContent from "../../components/builder/BuilderContent";

export default function BuilderPage({
    searchParams,
}: {
    searchParams: Promise<{
        template?: string;
    }>;
}) {
    return (
        <Suspense
            fallback={
                <main className="min-h-screen bg-gray-100">
                    <div className="p-8 text-center text-gray-500">
                        Loading Resume Builder...
                    </div>
                </main>
            }
        >
            <BuilderContent searchParams={searchParams} />
        </Suspense>
    );
}
