class AuthQueryKeys {
  all() {
    return ['auth'] as const;
  }

  me() {
    return [...this.all(), 'me'] as const;
  }
}

export const authQueryKeys = new AuthQueryKeys();
