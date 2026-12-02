import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "هلدینگ سرمایه‌گذاری آکام خزر",
    short_name: "آکام خزر",
    description:
      "هلدینگ سرمایه‌گذاری آکام خزر؛ سرمایه‌گذاری امروز، ارزش‌آفرینی فردا",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f4ef",
    theme_color: "#0a2230",
    dir: "rtl",
    lang: "fa",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/favicon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
