
import { SiteContent } from './types';

export const DEFAULT_CONTENT: SiteContent = {
  siteName: "PRO-SERVICE",
  title: "Bun venit pe platforma noastră",
  description: "Oferim servicii profesionale adaptate nevoilor tale. Programează o întâlnire acum pentru a discuta despre cum te putem ajuta să îți atingi obiectivele.",
  imageUrl: "https://picsum.photos/1200/800",
  ctaText: "Programează o întâlnire",
  showVideosPage: false,
  videosTitle: "Galeria noastră video",
  videosDescription: "Lipește codul de încorporare (iframe) de pe YouTube pentru a afișa clipurile aici.",
  videoEmbedCodes: []
};

/**
 * Parola stocată sub formă de Base64 pentru a nu fi vizibilă direct în codul sursă.
 * Valoarea decodificată este: "Silentium11!"
 */
export const ADMIN_PASSWORD_ENCODED = "U2lsZW50aXVtMTEh";

export const CALENDAR_IFRAME_SRC = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ2UKCarRmzTiPpCGM4sGC6mqqLuXY0wzzVIvpS97MjQzRjDksdICYK0qPKB76WGxJ0KHicjIklO?gv=true";
