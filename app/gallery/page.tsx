import UploadBox from "@/components/gallery/UploadBox";
import GalleryGrid from "@/components/gallery/GalleryGrid";

export default function GalleryPage() {
  return (
    <main
      className="
        max-w-7xl
        mx-auto
        h-full
        min-h-0
        flex
        flex-col
        px-4
        lg:pt-8
        overflow-y-auto
      "
    >
      {/* 업로드 영역 */}
      <div className="mb-8 shrink-0">
        <UploadBox />
      </div>

      {/* 팬아트 목록만 스크롤 */}
      <div className="min-h-0 flex-1">
        <GalleryGrid />
      </div>
    </main>
  );
}
