import { NextResponse } from 'next/server';
import { paths } from './site.mjs';
import { missingPage } from './missing.mjs';

// With dynamicParams=false Next skips the locale's not-found component.
export function proxy(request){
  const [,lang,...parts]=request.nextUrl.pathname.split('/');
  if(paths.includes(parts.join('/'))) return NextResponse.next();
  return new Response(missingPage(lang),{
    status:404,
    headers:{'Content-Type':'text/html; charset=utf-8','X-Robots-Tag':'noindex, nofollow'}
  });
}

export const config={matcher:['/gu/:path*','/en/:path*']};
