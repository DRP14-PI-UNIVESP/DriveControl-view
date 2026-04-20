class StudentQueryKeys {
  all() {
    return ['students'] as const;
  }

  me() {
    return [...this.all(), 'me'] as const;
  }

  detail(id: string) {
    return [...this.all(), 'detail', id] as const;
  }
}

export const studentQueryKeys = new StudentQueryKeys();
