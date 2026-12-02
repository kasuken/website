// @ts-check

import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import awsAmplify from "astro-aws-amplify";

import tailwindcss from "@tailwindcss/vite";

import { products } from "./src/data/products.ts";
import conferenceArchive from "./src/data/dotnetconf2026/index.json" with { type: "json" };

const site = "https://www.emanuelebartolesi.com";
const conferenceUrl = `${site}/events/dotnetconf2026`;

// Conditionally use AWS Amplify adapter for deployments
const isAWSDeployment = process.env.NODE_ENV === 'production' || process.env.AWS_AMPLIFY === 'true';

// https://astro.build/config
export default defineConfig({
  site,
  integrations: [
    mdx(),
    // Enumerate parameterized routes so the sitemap can include every entry.
    sitemap({
      customPages: [
        ...products.map((product) => `${site}/products/${product.slug}`),
        ...conferenceArchive.sessions.map(({ slug }) => `${conferenceUrl}/${slug}`),
      ],
    }),
  ],
  ...(isAWSDeployment && { adapter: awsAmplify() }),
  output: isAWSDeployment ? "server" : "static",

  vite: {
    plugins: [tailwindcss()],
  },
});