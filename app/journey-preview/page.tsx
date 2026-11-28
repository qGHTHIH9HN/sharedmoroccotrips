import "maplibre-gl/dist/maplibre-gl.css";
import JourneyPreview from "@/components/JourneyPreview";
export const metadata = {
  title: "Animated desert journey preview",
  robots: { index: false, follow: false },
};
export default function Page() {
  return (
    <main id="main" className="bg-[#f2e8d7] text-[#382515] pb-0!">
      <JourneyPreview />
    </main>
  );
}
