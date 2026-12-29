import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "पंडित मुरली मनोहर शर्मा जी • माँ बगलामुखी हवन पूजा, नलखेड़ा",
    short_name: "पंडित मुरली मनोहर शर्मा जी",
    description:
      "माँ बगलामुखी सिद्ध पीठ, नलखेड़ा में वैदिक पूजा, हवन, कुंडली विश्लेषण व ऑनलाइन संकल्प सेवा।",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFDF8",
    theme_color: "#7C0A0A",
    icons: [
      {
        src: "/icon.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/images/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
