import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const imageHostsPath = path.join(__dirname, "image-hosts.config.mjs");

/** Allowed remote image hosts are kept in image-hosts.config.mjs so new
 * publishers can be whitelisted without touching this file. */
const { imageHosts } = await import("./image-hosts.config.mjs");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: imageHosts.map((hostname) => ({
      protocol: "https",
      hostname,
    })),
  },
  experimental: {
    serverActions: { bodySizeLimit: "2mb" },
  },
};

export default nextConfig;
