import type { ILessonDomainDTO, ILessonStatus } from './dtos/lesson.domain.dto';
import type { ILessonPersistenceDTO } from './dtos/lesson.persistence.dto';

class LessonMapper {
  toDomain(persistence: ILessonPersistenceDTO): ILessonDomainDTO {
    return {
      id: persistence.id,
      instructorId: persistence.instructor_id,
      instructorName: persistence.instructor_name,
      studentId: persistence.student_id,
      studentName: persistence.student_name,
      vehicleId: persistence.vehicle_id,
      date: persistence.date,
      startTime: persistence.start_time,
      endTime: persistence.end_time,
      durationMinutes: persistence.duration_minutes,
      rating: persistence.rating,
      studentRating: persistence.student_rating,
      studentRatingNote: persistence.student_rating_note,
      notes: persistence.notes,
      difficulties: persistence.difficulties,
      status: persistence.status as ILessonStatus,
    };
  }

  toPersistence(domain: ILessonDomainDTO): ILessonPersistenceDTO {
    return {
      id: domain.id,
      instructor_id: domain.instructorId,
      instructor_name: domain.instructorName,
      student_id: domain.studentId,
      student_name: domain.studentName,
      vehicle_id: domain.vehicleId,
      date: domain.date,
      start_time: domain.startTime,
      end_time: domain.endTime,
      duration_minutes: domain.durationMinutes,
      rating: domain.rating,
      notes: domain.notes,
      difficulties: domain.difficulties,
      status: domain.status,
    };
  }
}

export const lessonMapper = new LessonMapper();
