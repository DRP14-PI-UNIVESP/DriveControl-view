export interface IAvailabilityDomainDTO {
  id: string;
  instructorId: string;
  date: string;
  startTime: string;
  durationMinutes: number;
  isBooked: boolean;
  notes?: string;
}
