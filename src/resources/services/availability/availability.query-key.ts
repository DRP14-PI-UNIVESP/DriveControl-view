class AvailabilityQueryKeys {
  all() {
    return ['availabilities'] as const;
  }

  byInstructor(instructorId: string) {
    return [...this.all(), 'instructor', instructorId] as const;
  }
}

export const availabilityQueryKeys = new AvailabilityQueryKeys();
