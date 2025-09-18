export interface ShortenedURL {
  id: string;
  originalUrl: string;
  shortCode: string;
  customShortCode?: string;
  validityPeriod: number;
  createdAt: Date;
  expiryDate: Date;
  clickCount: number;
  clicks?: ClickData[];
}

export interface ClickData {
  id: string;
  timestamp: Date;
  sourceReferrer: string;
  location: string;
  userAgent: string;
}