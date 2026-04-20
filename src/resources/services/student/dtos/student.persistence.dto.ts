export interface IStudentPersistenceDTO {
  id: string;
  user_id: string;
  name: string;
  email: string;
  cpf: string;
  desired_category: string;
  total_lessons?: number;
  average_rating?: number;
}
