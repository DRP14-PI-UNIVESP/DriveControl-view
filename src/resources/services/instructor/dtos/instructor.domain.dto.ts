export interface IInstructorDomainDTO {
  id: string;
  userId: string;
  name: string;
  email: string;
  licenseNumber: string;
  categories: string[];
  licenseStatus: string;
  rating?: number;
  totalLessons?: number;
}
