
import PersonalInfo from "./sections/PersonalInfo";
import type {
    PersonalInfoData,
    PersonalInfoChangeHandler,
} from "./types";

type ResumeFormProps = {
    personalInfo: PersonalInfoData;
    onPersonalInfoChange: PersonalInfoChangeHandler;
};

export default function ResumeForm({
    personalInfo,
    onPersonalInfoChange,
}: ResumeFormProps) {
    return (
        <div className="space-y-6">
            <PersonalInfo
                personalInfo={personalInfo}
                onChange={onPersonalInfoChange}
            />
        </div>
    );
}
