export interface ShortenedURL {
  id: string;
  originalUrl: string;
  shortCode: string;
  customShortCode?: string;
  validityPeriod: number;
  createdAt: string;
  expiryDate: string;
  clickCount: number;
}

const STORAGE_KEY = 'shortened_urls';

// Get all URLs from localStorage
export const getAllUrls = (): ShortenedURL[] => {
  if (typeof window === 'undefined') return [];
  const urlsJson = localStorage.getItem(STORAGE_KEY);
  return urlsJson ? JSON.parse(urlsJson) : [];
};

// Save a new URL
export const saveUrl = (url: Omit<ShortenedURL, 'id' | 'createdAt' | 'clickCount'>): ShortenedURL => {
  const urls = getAllUrls();
  const newUrl: ShortenedURL = {
    ...url,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    clickCount: 0,
  };
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...urls, newUrl]));
  return newUrl;
};

// Find URL by short code
export const findUrlByCode = (shortCode: string): ShortenedURL | undefined => {
  const urls = getAllUrls();
  return urls.find(url => url.shortCode === shortCode || url.customShortCode === shortCode);
};

// Increment click count for a URL
export const incrementClickCount = (id: string): void => {
  const urls = getAllUrls();
  const updatedUrls = urls.map(url => 
    url.id === id 
      ? { ...url, clickCount: (url.clickCount || 0) + 1 } 
      : url
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUrls));
};

// Delete a URL
export const deleteUrl = (id: string): void => {
  const urls = getAllUrls();
  const updatedUrls = urls.filter(url => url.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUrls));
};

// Generate a random short code
export const generateShortCode = (length: number = 6): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

// Check if a short code is available
export const isShortCodeAvailable = (code: string): boolean => {
  const urls = getAllUrls();
  return !urls.some(url => url.shortCode === code || url.customShortCode === code);
};
