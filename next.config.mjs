/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async redirects() {
    return ['', '/services', '/process', '/about', '/contact', '/samples', '/faq', '/privacy', '/terms', '/integrity'].map(path => ({source:path || '/',destination:`/en${path}`,permanent:true}));
  },
  async headers() {
    return [
      {source:'/fonts/:file.woff2',headers:[{key:'Cache-Control',value:'public, max-age=604800, must-revalidate'}]},
      {source:'/:path*',headers:[{key:'X-Content-Type-Options',value:'nosniff'},{key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},{key:'X-Frame-Options',value:'DENY'},{key:'Permissions-Policy',value:'camera=(), microphone=(), geolocation=()'}]}];
  },
};
export default nextConfig;
