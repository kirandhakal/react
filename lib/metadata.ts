import { siteConfig } from "@/lib/site-config";

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}
