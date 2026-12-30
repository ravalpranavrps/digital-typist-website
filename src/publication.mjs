// Explicit owner approval is required. Preview builds must never be indexed.
export const indexable = process.env.SITE_PUBLICATION === 'approved' && process.env.VERCEL_ENV !== 'preview';
