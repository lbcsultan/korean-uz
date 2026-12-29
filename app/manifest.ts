import type { MetadataRoute } from "next";

export const dynamic = "force-static";

/** 홈 화면에 설치했을 때의 이름, 아이콘, 모양 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "한국어 첫걸음 - 우즈벡어로 배우기",
    short_name: "한국어 첫걸음",
    description: "Oʻzbek tilida koreys tilini oʻrganing: hangul, qoʻshimchalar, soʻzlar va gaplar.",
    lang: "uz",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f6f8f7",
    theme_color: "#0b668c",
    categories: ["education"],
    // 그림을 바꾸면 v 의 숫자를 올린다. 주소가 달라져야 이미 설치한 앱의 아이콘도 바뀐다.
    icons: [
      { src: "/icons/icon-192.png?v=2", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png?v=2", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.png?v=2", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
