export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  credits: number;
  createdAt: Date;
}

export interface Generation {
  id: string;
  type: "headshot" | "creative" | "coloring";
  inputImageUrl: string;
  outputImageUrl: string;
  stylePreset: string;
  creditsUsed: number;
  createdAt: Date;
}

export interface StylePreset {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  category: "professional" | "creative" | "casual";
}

export interface CreditTransaction {
  id: string;
  amount: number;
  type: "purchase" | "usage" | "bonus";
  description: string;
  createdAt: Date;
}
