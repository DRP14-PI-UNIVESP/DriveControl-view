export interface IStudentDomainDTO {
  id: string;
  userId: string;
  name: string;
  email: string;
  cpf: string;
  desiredCategory: string;
  totalLessons?: number;
  averageRating?: number;
}
