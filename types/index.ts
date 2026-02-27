export interface PersonalDetails {
  name: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
}

export interface Education {
  id?: string;
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
}

export interface Resume {
  personalDetails: PersonalDetails;
  education: Education[];
  skills: Skill[];
}