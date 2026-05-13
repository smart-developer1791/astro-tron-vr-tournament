export const site = {
  name: 'SYSTRON VR Tournament',
  url: import.meta.env.SITE,
  description: 'Enter the Grid. The ultimate Virtual Reality Esports Tournament.',
  socialImage: '/og.svg',
} as const;

export function absoluteUrl(path: string): string {
  // If url is undefined during some early build steps, fallback to a dummy base to prevent crash
  return new URL(path, site.url || 'http://localhost:4321').toString();
}
