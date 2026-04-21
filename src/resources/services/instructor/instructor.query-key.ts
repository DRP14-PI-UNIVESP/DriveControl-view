import type { IListInstructorsParams } from './instructor.type';

class InstructorQueryKeys {
  all() {
    return ['instructors'] as const;
  }

  list(filters?: IListInstructorsParams) {
    return [...this.all(), 'list', filters] as const;
  }

  me() {
    return [...this.all(), 'me'] as const;
  }

  detail(id: string) {
    return [...this.all(), 'detail', id] as const;
  }
}

export const instructorQueryKeys = new InstructorQueryKeys();
