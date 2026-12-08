/**
 * برای دموی GitHub Pages نسخهٔ استاتیک ساخته می‌شود.
 * Cache Components و Partial Prefetching با static export سازگار نیستند،
 * پس فقط در حالت دمو غیرفعال می‌شوند.
 */

const isGithubPages = process.env.GITHUB_PAGES === "true";
const repoName = "3DLanding";

/** @type {import('next').NextConfig} */
const nextConfig = isGithubPages
  ? {
      output: "export",
      basePath: `/${repoName}`,
      trailingSlash: true,
      images: { unoptimized: true },
    }
  : {
      cacheComponents: true,
      partialPrefetching: true,
    };

export default nextConfig;
