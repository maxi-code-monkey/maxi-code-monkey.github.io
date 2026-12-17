export interface Quote {
  name: string;
  quote: Array<string>;
  position: string;
  linkedinProfileUrl: string;
  image: string;
};

export interface QuoteListProps {
  quotes: Array<Quote>;
};