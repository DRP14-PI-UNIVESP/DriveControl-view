export interface ILessonPersistenceDTO {
  id: string;
  instructor_id: string;
  instructor_name: string;
  student_id: string;
  student_name: string;
  vehicle_id: string;
  date: string;
  start_time: string;
  end_time: string;
  duration_minutes: number;
  rating?: number;
  student_rating?: number;
  student_rating_note?: string;
  notes?: string;
  difficulties?: string;
  status: string;
}
