import PhoneFrame from "@/components/PhoneFrame";
import DemoFlowMenu from "@/components/DemoFlowMenu";

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PhoneFrame>{children}</PhoneFrame>
      <DemoFlowMenu />
    </>
  );
}
