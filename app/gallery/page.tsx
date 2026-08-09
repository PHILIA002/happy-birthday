import UploadBox from "@/components/gallery/UploadBox";
import GalleryGrid from "@/components/gallery/GalleryGrid";

export default function GalleryPage() {
  return (
    <main
      className="
        max-w-7xl
        mx-auto

        px-4
        lg:pt-8
      "
    >
      <div className="mb-8">
        <UploadBox />
      </div>

      <GalleryGrid />
    </main>
  );
}