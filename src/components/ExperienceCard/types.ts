export interface ExperienceCardProps {
  fromYear: string;
  toYear: string;
  position: string;
  employer: string;
  description: Array<string>;
  stack: Array<string>;
  url?: string;
  // Position in the list, used to stagger the entrance animation.
  index?: number;
}