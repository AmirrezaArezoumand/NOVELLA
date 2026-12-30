import type { MetadataRoute } from "next";

/** Pages carry `noindex` while the catalogue is demo data; crawling stays allowed so it is seen. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" } };
}
