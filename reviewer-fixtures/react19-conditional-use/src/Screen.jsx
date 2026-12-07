import { createContext, use } from 'react';

const Theme = createContext('light');

export function Label({ themed }) {
  if (!themed) return <span>Label</span>;
  const theme = use(Theme);
  return <span className={theme}>Label</span>;
}
