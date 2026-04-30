class LessonQueryKeys {
  all() {
    return ['lessons'] as const;
  }

  byStudent(studentId: string) {
    return [...this.all(), 'student', studentId] as const;
  }

  byInstructor(instructorId: string) {
    return [...this.all(), 'instructor', instructorId] as const;
  }

  detail(id: string) {
    return [...this.all(), 'detail', id] as const;
  }

  bookedTimes(instructorId: string, date: string) {
    return [...this.all(), 'booked-times', instructorId, date] as const;
  }
}

export const lessonQueryKeys = new LessonQueryKeys();
