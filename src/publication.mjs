// Even an inherited approval flag cannot enable a Vercel preview or development build.
export function canIndex({SITE_PUBLICATION,VERCEL_ENV,VERCEL,NODE_ENV}){
  if(SITE_PUBLICATION!=='approved'||NODE_ENV!=='production') return false;
  if(VERCEL_ENV||VERCEL) return VERCEL_ENV==='production';
  return true;
}
export const indexable=canIndex(process.env);
