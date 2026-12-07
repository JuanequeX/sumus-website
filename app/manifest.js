export const dynamic = "force-static";

export default function manifest() {
  return {
    name: "Sumus",
    short_name: "Sumus",
    description: "Sumus is a software company from Colima building modern digital products. ✨",
    start_url: "/",
    display: "standalone",
    background_color: "#313130",
    theme_color: "#313130",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
