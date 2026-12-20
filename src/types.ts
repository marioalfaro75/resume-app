export interface Resume {
  basics: {
    name: string;
    label: string;
    image?: string;
    email?: string;
    phone?: string;
    url?: string;
    summary?: string | string[];
    location?: {
      city: string;
      region: string;
      countryCode: string;
    };
    profiles: Array<{
      network: string;
      username: string;
      url: string;
    }>;
  };
  work: Array<{
    name: string;
    position: string;
    url?: string;
    startDate: string;
    endDate?: string | null;
    summary: string | string[];
    highlights: string[];
    achievements?: string[];
    keywords?: string[];
  }>;
  education: Array<{
    institution: string;
    url?: string;
    area: string;
    studyType: string;
    startDate: string;
    endDate: string;
    score?: string;
    courses?: string[];
  }>;
  skills: Array<{
    name: string;
    keywords: string[];
  }>;
  projects?: Array<{
    name: string;
    description: string;
    url?: string;
    highlights?: string[];
    keywords?: string[];
  }>;
  certificates?: Array<{
    name: string;
    date: string;
    issuer: string;
    url?: string;
  }>;
  languages?: Array<{
    language: string;
    fluency: string;
  }>;
}
