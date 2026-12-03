import { Hero } from "@/components/sections/Hero";
import { MasterBorn } from "@/components/masterborn/MasterBorn";

// Sections go in outline order between the hero and the MasterBorn block, which always stays last.
export default function Page() {
  return (
    <>
      <main>
        <Hero />
      </main>
      <MasterBorn
        company="Company"
        pitch="One or two sentences on why this page exists, tied to the role the company is hiring for."
      />
    </>
  );
}
