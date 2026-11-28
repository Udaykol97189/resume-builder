
import type { PersonalInfoData } from "./types";

type ResumePreviewProps = {
    personalInfo: PersonalInfoData;
};

export default function ResumePreview({
    personalInfo,
}: ResumePreviewProps) {
    const {
        fullName,
        jobTitle,
        email,
        phone,
        location,
        summary,
    } = personalInfo;

    return (
        <div className="mx-auto aspect-[210/297] w-full max-w-[595px] overflow-hidden bg-white p-6 shadow-md sm:p-10">

            {/* Resume Header */}
            <header className="border-b-2 border-gray-800 pb-5">
                <h1 className="break-words text-2xl font-bold uppercase tracking-wide text-gray-900">
                    {fullName || "Your Name"}
                </h1>

                <p className="mt-2 text-sm font-medium text-gray-600">
                    {jobTitle || "Professional Title"}
                </p>

                <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-500">
                    {email && <span>{email}</span>}
                    {phone && <span>{phone}</span>}
                    {location && <span>{location}</span>}
                </div>
            </header>

            {/* Professional Summary */}
            <section className="mt-6">
                <h2 className="border-b border-gray-300 pb-2 text-sm font-bold uppercase tracking-wider text-gray-800">
                    Professional Summary
                </h2>

                <p className="mt-3 whitespace-pre-wrap break-words text-xs leading-6 text-gray-600">
                    {summary || "Your professional summary will appear here."}
                </p>
            </section>

            {/* Experience Placeholder */}
            <section className="mt-6">
                <h2 className="border-b border-gray-300 pb-2 text-sm font-bold uppercase tracking-wider text-gray-800">
                    Experience
                </h2>

                <p className="mt-3 text-xs text-gray-400">
                    Your work experience will appear here.
                </p>
            </section>

            {/* Education Placeholder */}
            <section className="mt-6">
                <h2 className="border-b border-gray-300 pb-2 text-sm font-bold uppercase tracking-wider text-gray-800">
                    Education
                </h2>

                <p className="mt-3 text-xs text-gray-400">
                    Your education details will appear here.
                </p>
            </section>

        </div>
    );
}
