export type ILessonStatus = 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

export interface ILessonDomainDTO {
  id: string;
  instructorId: string;
  instructorName: string;
  studentId: string;
  studentName: string;
  vehicleId: string;
  date: string;
  startTime: string;
  endTime: string;
  durationMinutes: number;
  rating?: number;
  studentRating?: number;
  studentRatingNote?: string;
  notes?: string;
  difficulties?: string;
  status: ILessonStatus;
}
