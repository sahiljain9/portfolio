export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  document?: string;
}

export const certifications: Certification[] = [];
