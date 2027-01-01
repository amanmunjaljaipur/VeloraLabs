import { ClassGuidePage, classGuideMetadata } from "@/components/sections/ClassGuidePage";

export const metadata = classGuideMetadata(8);

export default function Page() {
  return <ClassGuidePage grade={8} />;
}
