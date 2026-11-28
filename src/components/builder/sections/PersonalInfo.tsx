import type {
    PersonalInfoData,
    PersonalInfoChangeHandler,
} from "../types";

type PersonalInfoProps = {
    personalInfo: PersonalInfoData;
    onChange: PersonalInfoChangeHandler;
};

export default function PersonalInfo({
    personalInfo,
    onChange,
}: PersonalInfoProps) {
    return (
        <section className="space-y-5">
            <div>
                <h3 className="text-base font-semibold text-gray-900">
                    Personal Information
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                    Enter your basic contact and professional details.
                </p>
            </div>

            <div className="space-y-4">

                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                        Full Name
                    </label>
                    <input
                        type="text"
                        name="fullName"
                        value={personalInfo.fullName}
                        onChange={(e) => onChange("fullName", e.target.value)}
                        maxLength={100}
                        autoComplete="name"
                        placeholder="Enter your full name"
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                        Professional Title
                    </label>
                    <input
                        type="text"
                        name="jobTitle"
                        value={personalInfo.jobTitle}
                        onChange={(e) => onChange("jobTitle", e.target.value)}
                        maxLength={120}
                        placeholder="e.g. Software Developer"
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Email Address
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={personalInfo.email}
                            onChange={(e) => onChange("email", e.target.value)}
                            maxLength={254}
                            autoComplete="email"
                            placeholder="your@email.com"
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Phone Number
                        </label>
                        <input
                            type="tel"
                            name="phone"
                            value={personalInfo.phone}
                            onChange={(e) => onChange("phone", e.target.value)}
                            maxLength={30}
                            autoComplete="tel"
                            placeholder="Enter phone number"
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                    </div>
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                        Location
                    </label>
                    <input
                        type="text"
                        name="location"
                        value={personalInfo.location}
                        onChange={(e) => onChange("location", e.target.value)}
                        maxLength={150}
                        autoComplete="address-level2"
                        placeholder="City, Country"
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                        Professional Summary
                    </label>
                    <textarea
                        name="summary"
                        value={personalInfo.summary}
                        onChange={(e) => onChange("summary", e.target.value)}
                        rows={5}
                        maxLength={1000}
                        placeholder="Write a short professional introduction..."
                        className="w-full resize-y rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                    <p className="mt-1 text-xs text-gray-400">
                        {personalInfo.summary.length}/1000 characters
                    </p>
                </div>

            </div>
        </section>
    );
}
