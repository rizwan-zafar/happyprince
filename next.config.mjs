/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: { root: import.meta.dirname },
  serverExternalPackages: ["@prisma/client", "@prisma/adapter-mariadb", "mariadb"],
  outputFileTracingIncludes: { "/**": ["./node_modules/.prisma/client/query_compiler_bg.wasm"] },
  experimental: { serverActions: { bodySizeLimit: "6mb" } },
};

export default nextConfig;
