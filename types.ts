export interface DoctorFormData {
  fullName: string;
  email: string;
  phone: string;
  specialization: string;
  qualifications: string;
  employmentType: 'permanent' | 'locum';
  expectedPay: string;
  preferredLocation: string;
  resumeLink: string;
}

export interface HospitalFormData {
  hospitalName: string;
  contactPerson: string;
  email: string;
  phone: string;
  location: string;
  staffNeeded: string;
  employmentType: 'permanent' | 'locum' | 'both';
  details: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface NavItem {
  label: string;
  path: string;
}

export interface BlogPost {
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  image: string;
}

export interface JobPost {
  id: string;
  title: string;
  type: 'locum' | 'permanent';
  specialization: string;
  location: string;
  pay: string;
  postedDate: string;
  urgent: boolean;
}

export interface User {
  name: string;
  email: string;
  role: 'doctor' | 'hospital';
  password?: string; // Storing for local simulation
  phone?: string;
}
