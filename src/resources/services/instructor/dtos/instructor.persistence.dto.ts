export interface IInstructorPersistenceDTO {
  id: string;
  user_id: string;
  name: string;
  email: string;
  license_number: string;
  category: string;
  license_status: string;
  rating?: number;
  total_lessons?: number;
}
