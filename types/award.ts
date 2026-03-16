export interface AwardWinner {
  category: string;
  winner: string;
  reason: string;
}

export interface Award {
  id: string;
  slug: string;
  title: string;
  year: number;
  badgeLabel: string;
  description: string;
  summary: string;
  categories: string[];
  winners: AwardWinner[];
  methodology: string[];
}
