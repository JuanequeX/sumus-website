/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export to ./out, deployed to GitHub Pages (see .github/workflows/deploy.yml).
  output: "export",
  // GitHub Pages has no image optimization server.
  images: { unoptimized: true },
};

export default nextConfig;
