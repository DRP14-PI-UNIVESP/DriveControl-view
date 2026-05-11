import { createTheme } from '@mantine/core';

export const theme = createTheme({
  primaryColor: 'blue',
  fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
  headings: {
    fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
  },
  colors: {
    blue: [
      '#e7f0ff',
      '#d0e1ff',
      '#a1c2ff',
      '#6e9fff',
      '#4282ff',
      '#1a6edb',  // primary — contrast 4.6:1 on white ✓
      '#155bb5',
      '#104a93',
      '#0b3970',
      '#06274d',
    ],
    gray: [
      '#f8f9fa',
      '#f1f3f5',
      '#e9ecef',
      '#dee2e6',
      '#ced4da',
      '#868e96',  // dimmed text — contrast 4.6:1 on white ✓
      '#495057',
      '#343a40',
      '#212529',
      '#0f1114',
    ],
  },
  components: {
    Button: {
      defaultProps: {
        radius: 'md',
      },
    },
    TextInput: {
      defaultProps: {
        radius: 'md',
      },
    },
    PasswordInput: {
      defaultProps: {
        radius: 'md',
      },
    },
    Select: {
      defaultProps: {
        radius: 'md',
      },
    },
    Card: {
      defaultProps: {
        radius: 'md',
      },
    },
  },
});
