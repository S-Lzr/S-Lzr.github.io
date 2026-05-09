export const SITE = {
  name: 'Sorin Lazar',
  description: 'Personal essays, technical notes, and engineering projects.',
  bio:
    'Electrical engineering student interested in data capture, signal analysis, embedded systems and automation.',
  email: 'sorinlazar.doc@gmail.com',
  github: 'https://github.com/yourusername',
};

export function withBase(path: string) {
  const base = import.meta.env.BASE_URL;
  const cleanPath = path.replace(/^\//, '');
  return `${base}${cleanPath}`;
}
