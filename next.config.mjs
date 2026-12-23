/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pure static site: `npm run build` writes ./out, which any web host can serve.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
  // Tailwind, used only by src/components/range-showcase.css (see node_modules/next/dist/docs, getting-started/css).
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"] } } },
};

export default nextConfig;
