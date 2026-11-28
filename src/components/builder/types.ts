
export type PersonalInfoData = {
    fullName: string;
    jobTitle: string;
    email: string;
    phone: string;
    location: string;
    summary: string;
};

export type PersonalInfoChangeHandler = (
    field: keyof PersonalInfoData,
    value: string
) => void;
