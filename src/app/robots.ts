// app/robots.ts
import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*', // '*' means ALL search engines (Google, Bing, DuckDuckGo)
      allow: '/',     // Allow them to scan everything from the root down
    },
    sitemap: 'https://achinta.in/sitemap.xml',
  };
}