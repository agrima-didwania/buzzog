import { getPaginatedHomeMetadata, renderPaginatedHome } from "@/lib/home-pagination";

export const metadata = getPaginatedHomeMetadata(4);

export default function HomePage4() {
  return renderPaginatedHome(4);
}
