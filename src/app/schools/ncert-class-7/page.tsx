import { NcertPublicClassPage } from "@/components/ncert/NcertPublicClassPage";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Class 7 NCERT Chapter Videos",
  description: "Class 7 NCERT chapter videos from Verlin Labs. Classes without published videos show a coming soon page.",
  path: "/schools/ncert-class-7",
});

export default function Page() {
  return <NcertPublicClassPage classNum={7} />;
}
