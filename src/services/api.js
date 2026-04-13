import axios from 'axios';

const baseURL =
  import.meta.env.VITE_API_URL?.replace(/\/$/, '') ||
  (import.meta.env.DEV ? '' : undefined);

export const api = axios.create({
  baseURL: baseURL ?? '',
  withCredentials: true,
});
