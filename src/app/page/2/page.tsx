import { getPaginatedHomeMetadata, renderPaginatedHome } from "@/lib/home-pagination";

export const metadata = getPaginatedHomeMetadata(2);

export default function HomePage2() {
  return renderPaginatedHome(2);
}
