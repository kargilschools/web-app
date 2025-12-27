/** @type {import('next').NextConfig} */
const repoName = process.env.NEXT_PUBLIC_BASE_PATH
  || (process.env.GITHUB_REPOSITORY && process.env.GITHUB_REPOSITORY.split('/')[1])
  || '';

const normalizedBasePath = repoName ? `/${repoName.replace(/^\/|\/$/g, '')}` : '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: normalizedBasePath,
  },
};

if (normalizedBasePath) {
  nextConfig.basePath = normalizedBasePath;
  nextConfig.assetPrefix = normalizedBasePath;
}

module.exports = nextConfig;
