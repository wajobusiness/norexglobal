import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://norex-global.com'
  const lastModified = new Date()

  return [
    { url: baseUrl, lastModified, changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/about`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/divisions`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/divisions#supermarket`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/divisions#kitchen`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/divisions#lifestyle`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/shop`, lastModified, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/gallery`, lastModified, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/contact`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
  ]
}
