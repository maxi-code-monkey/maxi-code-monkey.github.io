export interface Profile {
  name: string;
  roleTitle: string;
  emails: { live: string; gmail: string };
  links: { github: string; linkedin: string; calendly: string };
  careerStartYear: number;
  reactStartYear: number;
}

export const profile: Profile = {
  name: 'Maxi Gomez',
  roleTitle: 'Senior Web Developer',
  emails: {
    live: 'maxi.gomez.tumini@live.com',
    gmail: 'maxi.gomez.tumini@gmail.com',
  },
  links: {
    github: 'https://www.github.com/maxi-code-monkey/',
    linkedin: 'https://www.linkedin.com/in/maximiliano-gomez-49ba1ab2/',
    calendly: 'https://calendly.com/maxi-gomez-tumini/30min',
  },
  careerStartYear: 2011,
  reactStartYear: 2016,
};

export const firstName = profile.name.split(' ')[0];

export const yearsSince = (startYear: number, now: Date = new Date()): number =>
  now.getFullYear() - startYear;

export const mailto = (email: string): string => `mailto:${email}`;
