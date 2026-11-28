"use client";

import Link from "next/link";

type BuilderHeaderProps = {
    templateName?: string;
};

export default function BuilderHeader({
    templateName = "Professional",
}: BuilderHeaderProps) {
    return (
        <header className="sticky top-0 z-40 w-full border-b border-gray-200 bg-white">
            <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-4 sm:px-6">

                {/* Left section */}
                <div className="flex items-center gap-4">
                    <Link
                        href="/templates"
                        className="text-sm font-medium text-gray-500 hover:text-gray-900"
                    >
                        ← Templates
                    </Link>

                    <div className="hidden h-6 w-px bg-gray-200 sm:block" />

                    <div>
                        <h1 className="text-base font-semibold text-gray-900">
                            Resume Builder
                        </h1>

                        <p className="text-xs text-gray-500">
                            {templateName} Template
                        </p>
                    </div>
                </div>

                {/* Right section */}
                <div className="flex items-center gap-3">
                    <span className="hidden text-xs text-gray-500 sm:block">
                        Not saved
                    </span>

                    <button
                        type="button"
                        disabled
                        title="Download will be available in a later development phase"
                        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white opacity-60 cursor-not-allowed"
                    >
                        Download PDF
                    </button>
                </div>

            </div>
        </header>
    );
}
