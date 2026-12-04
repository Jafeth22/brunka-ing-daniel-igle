import path from "node:path";
import type { NextConfig } from "next";

const config: NextConfig = {
  transpilePackages: ["@brunka/client-config", "@brunka/content", "@brunka/kernel", "@brunka/leads", "@brunka/projects", "@brunka/seo"],
  turbopack: { root: path.join(__dirname, "../..") },
  images: { formats: ["image/avif", "image/webp"], remotePatterns: [{ protocol: "https", hostname: "architectengineer.cr", pathname: "/wp-content/uploads/**" }] },
  async redirects() {
    // Conserva el posicionamiento de las direcciones del sitio actual.
    const to = (source: string, destination: string) => ({ source, destination, permanent: true });
    return [
      to("/", "/es"), to("/home", "/en"), to("/about", "/en/about"), to("/contact", "/en/contact"), to("/servicios", "/en/services"),
      to("/portfolio-some-of-our-projects", "/en/projects"), to("/portfolio/item/:slug", "/en/projects/:slug"),
      to("/architectural-design-services-in-costa-rica", "/en/services/architectural-design"),
      to("/costa-rica-site-plans-permits", "/en/services/plans-and-permits"),
      to("/new-home-builder-in-costa-rica", "/en/services/technical-direction"),
    ];
  },
};
export default config;
