export interface Experience {
  fromYear: string;
  toYear: string;
  position: string;
  employer: string;
  description: Array<string>;
  stack: Array<string>;
  url?: string;
}

export interface ExperienceCardProps extends Experience {
  isOpen: boolean;
  onToggle: () => void;
  // Position in the list, used to stagger the entrance animation.
  index?: number;
}
