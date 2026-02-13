
export interface SiteContent {
  siteName: string;
  title: string;
  description: string;
  imageUrl: string;
  ctaText: string;
  // Configurație Video
  showVideosPage: boolean;
  videosTitle: string;
  videosDescription: string;
  videoEmbedCodes: string[]; // Schimbat din videoUrls în videoEmbedCodes
}

export interface AuthState {
  isAuthenticated: boolean;
}
