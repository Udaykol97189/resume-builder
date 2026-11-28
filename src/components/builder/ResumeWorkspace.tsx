
"use client";

import { useState } from "react";
import ResumeForm from "./ResumeForm";
import ResumePreview from "./ResumePreview";
import type { PersonalInfoData } from "./types";

const initialPersonalInfo: PersonalInfoData = {
    fullName: "",
    jobTitle: "",
    email: "",
    phone: "",
    location: "",
    summary: "",
};

export default function ResumeWorkspace() {
    const [personalInfo, setPersonalInfo] =
        useState<PersonalInfoData>(initialPersonalInfo);

    function updatePersonalInfo(
        field: keyof PersonalInfoData,
        value: string
    ) {
        setPersonalInfo((current) => ({
            ...current,
            [field]: value,
        }));
    }

    return (
        <div className="mx-auto w-full max-w-[1600px]">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">

                {/* Left: Resume Editor */}
                <section className="min-w-0 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                    <div className="mb-6">
                        <h2 className="text-lg font-semibold text-gray-900">
                            Edit Your Resume
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Add your information to build your resume.
                        </p>
                    </div>

                    <ResumeForm
                        personalInfo={personalInfo}
                        onPersonalInfoChange={updatePersonalInfo}
                    />
                </section>

                {/* Right: Live Resume Preview */}
                <section className="min-w-0">
                    <div className="mb-4">
                        <h2 className="text-lg font-semibold text-gray-900">
                            Live Preview
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Changes appear here automatically.
                        </p>
                    </div>

                    <div className="rounded-xl border border-gray-200 bg-gray-200 p-4 sm:p-6">
                        <ResumePreview personalInfo={personalInfo} />
                    </div>
                </section>

            </div>
        </div>
    );
}
