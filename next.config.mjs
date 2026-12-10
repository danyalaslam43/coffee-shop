// Static export, so the site can be hosted on GitHub Pages, Vercel or Netlify.
// NEXT_PUBLIC_BASE_PATH is set by the GitHub Pages workflow (e.g. "/coffee-shop").
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
};

export default nextConfig;
