# Architecture rules

- Register route-specific structured data through the shared SEO schema builder and maintain the static sitemap with page-specific content dates, so discovery metadata has one consistent implementation.
- Reference uploaded dossier imagery through WebP Lovable Asset pointers, so repository size stays small and source artwork remains unchanged.
- Keep contact UI shared inside Community and process submissions only through the contact Edge Function with service-only storage, atomic rate limits and idempotent owner notifications, so visitor data stays private and email failures do not lose contacts.