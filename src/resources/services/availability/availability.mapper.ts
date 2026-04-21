import type { IAvailabilityDomainDTO } from './dtos/availability.domain.dto';
import type { IAvailabilityPersistenceDTO } from './dtos/availability.persistence.dto';

class AvailabilityMapper {
  toDomain(persistence: IAvailabilityPersistenceDTO): IAvailabilityDomainDTO {
    return {
      id: persistence.id,
      instructorId: persistence.instructor_id,
      date: persistence.date,
      startTime: persistence.start_time,
      durationMinutes: persistence.duration_minutes,
      isBooked: persistence.is_booked,
      notes: persistence.notes,
    };
  }
}

export const availabilityMapper = new AvailabilityMapper();
