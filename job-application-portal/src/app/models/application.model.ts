export interface Skill {
  skillName: string;
  proficiency: string;
}

export interface Project {
  title: string;
  technologies: string;
  description: string;
  githubUrl: string;
}

export interface JobApplication {
  id: number;

  personalInformation: {
    fullName: string;
    email: string;
    phone: string;
    dob: string;
    gender: string;
    address: string;
    city: string;
    pinCode: string;
  };

  educationalInformation: {
    qualification: string;
    specialization: string;
    college: string;
    graduationYear: number;
    percentage: number;
  };

  professionalInformation: {
    jobRole: string;
    experienceType: string;
    yearsOfExperience: number | null;
    previousCompany: string;
    expectedSalary: number;
    preferredLocation: string;
    noticePeriod: string;
  };

  skills: Skill[];
  projects: Project[];

  accountInformation: {
    username: string;
  };
}