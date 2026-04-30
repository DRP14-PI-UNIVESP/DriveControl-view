export interface IAvailabilityPersistenceDTO {
  id: string;
  instructor_id: string;
  date: string;
  start_time: string;
  duration_minutes: number;
  is_booked: boolean;
  notes?: string;
}
