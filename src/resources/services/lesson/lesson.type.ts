export interface ICreateLessonInput {
  instructorId: string;
  vehicleId: string;
  date: string;
  startTime: string;
  durationMinutes: number;
  notes?: string;
}

export interface ICreateLessonByInstructorInput {
  studentEmail: string;
  vehicleId: string;
  date: string;
  startTime: string;
  durationMinutes: number;
  notes?: string;
}

export interface ICompleteLessonInput {
  rating: number;
  notes?: string;
  difficulties?: string;
}

export interface IListLessonsParams {
  studentId?: string;
  instructorId?: string;
}

export interface IBookedTime {
  startTime: string;
  durationMinutes: number;
}

export interface IRateLessonInput {
  studentRating: number;
  studentRatingNote?: string;
}

export interface IRescheduleLessonInput {
  date: string;
  startTime: string;
  durationMinutes: number;
}
