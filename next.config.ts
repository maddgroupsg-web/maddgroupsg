import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
  async redirects() {
    return [
      { source: "/private-classes-booking", destination: "https://maddspace.trafft.com", permanent: false },
      { source: "/blog-feed.xml", destination: "/blog", permanent: false },
      { source: "/trial/kpop", destination: "/trial/dance", permanent: false },
      { source: "/trial/hiphop", destination: "/trial/dance", permanent: false },
      { source: "/trial/show-choir", destination: "/trial/singing", permanent: false },
      // Pages the previous site had that this one does not. Blog posts and old links still point at them, so each
      // goes to the closest page here instead of a "not found" page.
      { source: "/showchoir", destination: "/classes", permanent: false },
      { source: "/audition", destination: "/idol-training-singapore", permanent: false },
      { source: "/maddartistes", destination: "/idol-training-singapore", permanent: false },
      { source: "/our-artistes", destination: "/idol-training-singapore", permanent: false },
      { source: "/dance-talent-development-programme", destination: "/hiphop", permanent: false },
      { source: "/videos", destination: "/performances", permanent: false },
      { source: "/bookings", destination: "/allclasses-schedule", permanent: false },
      { source: "/:age(preschool|juniorkids|preteens-teens|youth-adults)-schedule", destination: "/allclasses-schedule", permanent: false },
      { source: "/openhouse", destination: "/open-classes", permanent: false },
      { source: "/open-house-2026", destination: "/open-classes", permanent: false },
      { source: "/opensessions", destination: "/open-classes", permanent: false },
      { source: "/studio-gallery", destination: "/studios", permanent: false },
      { source: "/preschool", destination: "/preschool-classes", permanent: false },
      { source: "/sing", destination: "/singing-classes-singapore", permanent: false },
      { source: "/best-singing-classes-singapore", destination: "/singing-classes-singapore", permanent: false },
      { source: "/dsa-preparation", destination: "/dsaacademy", permanent: false },
    ];
  },
};

export default nextConfig;
