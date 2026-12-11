import { getPaginatedHomeMetadata, renderPaginatedHome } from "@/lib/home-pagination";

export const metadata = getPaginatedHomeMetadata(3);

export default function HomePage3() {
  return renderPaginatedHome(3);
}
