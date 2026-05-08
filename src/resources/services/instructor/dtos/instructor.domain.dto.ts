export interface IInstructorDomainDTO {
  id: string;
  userId: string;
  name: string;
  email: string;
  licenseNumber: string;
  categories: string[];
  licenseStatus: string;
  phone?: string;
  location?: string;
  rating?: number;
  totalLessons?: number;
}
