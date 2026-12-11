import { getPaginatedHomeMetadata, renderPaginatedHome } from "@/lib/home-pagination";

export const metadata = getPaginatedHomeMetadata(5);

export default function HomePage5() {
  return renderPaginatedHome(5);
}
