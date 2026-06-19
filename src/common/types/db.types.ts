export type UserRole = 'employer' | 'candidate' | 'admin';
export type JobStatus = 'draft' | 'published' | 'closed';
export type ApplicationStatus = 'pending' | 'reviewed' | 'rejected' | 'accepted';

export interface UserRecord {
  id: number;
  email: string;
  password: string;
  role: UserRole;
  created_at: Date;
}

export interface EmployerProfileRecord {
  id: number;
  user_id: number;
  company: string;
  website: string | null;
  description: string | null;
}

export interface CandidateProfileRecord {
  id: number;
  user_id: number;
  full_name: string;
  skills: string[] | null;
  cv_url: string | null;
}

export interface JobRecord {
  id: number;
  employer_id: number;
  title: string;
  description: string;
  salary_min: number | null;
  salary_max: number | null;
  location: string | null;
  skills: string[] | null;
  status: JobStatus;
  created_at: Date;
}

export interface ApplicationRecord {
  id: number;
  job_id: number;
  candidate_id: number;
  status: ApplicationStatus;
  cover_letter: string | null;
  applied_at: Date;
}
