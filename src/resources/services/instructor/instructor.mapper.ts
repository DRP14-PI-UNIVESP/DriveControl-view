import type { IInstructorDomainDTO } from './dtos/instructor.domain.dto';
import type { IInstructorPersistenceDTO } from './dtos/instructor.persistence.dto';

class InstructorMapper {
  toDomain(persistence: IInstructorPersistenceDTO): IInstructorDomainDTO {
    return {
      id: persistence.id,
      userId: persistence.user_id,
      name: persistence.name,
      email: persistence.email,
      licenseNumber: persistence.license_number,
      categories: persistence.categories,
      licenseStatus: persistence.license_status,
      phone: persistence.phone,
      location: persistence.location,
      rating: persistence.rating,
      totalLessons: persistence.total_lessons,
    };
  }

  toPersistence(domain: IInstructorDomainDTO): IInstructorPersistenceDTO {
    return {
      id: domain.id,
      user_id: domain.userId,
      name: domain.name,
      email: domain.email,
      license_number: domain.licenseNumber,
      categories: domain.categories,
      license_status: domain.licenseStatus,
      phone: domain.phone,
      location: domain.location,
      rating: domain.rating,
      total_lessons: domain.totalLessons,
    };
  }
}

export const instructorMapper = new InstructorMapper();
