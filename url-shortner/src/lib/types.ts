export interface ShortenedURL {
  id: string;
  originalUrl: string;
  shortCode: string;
  customShortCode?: string;
  validityPeriod: number;
  createdAt: Date;
  expiryDate: Date;
  clickCount: number;
}
