import JourneyPreview from "@/components/JourneyPreview";
export const metadata = {
  title: "Five-day Erg Zahar trek from M’Hamid",
  robots: { index: false, follow: false },
};
export default function Page() {
  return (
    <main id="main" className="bg-[#f2e8d7] text-[#382515] pb-0!">
      <JourneyPreview />
    </main>
  );
}
