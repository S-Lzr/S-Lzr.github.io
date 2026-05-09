export const SITE = {
  name: 'Your Name',
  description: 'Personal essays, technical notes, and engineering projects.',
  bio:
    'is an electrical engineering student interested in circuits, embedded systems, computing, and clear technical writing.',
  email: 'you@example.com',
  github: 'https://github.com/yourusername',
  linkedin: 'https://www.linkedin.com/in/yourusername/',
};

export function withBase(path: string) {
  const base = import.meta.env.BASE_URL;
  const cleanPath = path.replace(/^\//, '');
  return `${base}${cleanPath}`;
}
