import type { IStudentDomainDTO } from './dtos/student.domain.dto';
import type { IStudentPersistenceDTO } from './dtos/student.persistence.dto';

class StudentMapper {
  toDomain(persistence: IStudentPersistenceDTO): IStudentDomainDTO {
    return {
      id: persistence.id,
      userId: persistence.user_id,
      name: persistence.name,
      email: persistence.email,
      cpf: persistence.cpf,
      desiredCategory: persistence.desired_category,
      totalLessons: persistence.total_lessons,
      averageRating: persistence.average_rating,
    };
  }

  toPersistence(domain: IStudentDomainDTO): IStudentPersistenceDTO {
    return {
      id: domain.id,
      user_id: domain.userId,
      name: domain.name,
      email: domain.email,
      cpf: domain.cpf,
      desired_category: domain.desiredCategory,
      total_lessons: domain.totalLessons,
      average_rating: domain.averageRating,
    };
  }
}

export const studentMapper = new StudentMapper();
