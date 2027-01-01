import { ClassGuidePage, classGuideMetadata } from "@/components/sections/ClassGuidePage";

export const metadata = classGuideMetadata(10);

export default function Page() {
  return <ClassGuidePage grade={10} />;
}
