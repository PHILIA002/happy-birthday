"use client";

import { useState } from "react";
import { Upload } from "lucide-react";
import { supabase } from "@/lib/supabase";

interface UploadBoxProps {
  onUploaded?: () => void;
}

export default function UploadBox({
  onUploaded,
}: UploadBoxProps) {
  const [loading, setLoading] = useState(false);

  const handleUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(e.target.files || []);

    if (!files.length || loading) return;

    try {
      setLoading(true);

      const allowed = [
        "jpg",
        "jpeg",
        "png",
        "webp",
        "gif",
      ];

      for (const file of files) {
        // 이미지 확인
        if (!file.type.startsWith("image/")) {
          throw new Error(
            `${file.name}: 이미지 파일만 업로드 가능합니다.`
          );
        }

        // 용량 확인
        if (file.size > 10 * 1024 * 1024) {
          throw new Error(
            `${file.name}: 10MB 이하만 업로드 가능합니다.`
          );
        }

        // 확장자 확인
        const ext =
          file.name.split(".").pop()?.toLowerCase() || "jpg";

        if (!allowed.includes(ext)) {
          throw new Error(
            `${file.name}: jpg, jpeg, png, webp, gif 파일만 가능합니다.`
          );
        }

        // 파일명 생성
        const fileName = `${Date.now()}-${crypto.randomUUID()}.${ext}`;

        // Storage 업로드
        const { error: uploadError } =
          await supabase.storage
            .from("gallery")
            .upload(fileName, file, {
              upsert: false,
            });

        if (uploadError) {
          console.error("Storage Error:", uploadError);
          throw uploadError;
        }

        // Public URL
        const {
          data: { publicUrl },
        } = supabase.storage
          .from("gallery")
          .getPublicUrl(fileName);

        // DB 저장
        const { error: dbError } = await supabase
          .from("gallery")
          .insert({
            image_url: publicUrl,
          });

        if (dbError) {
          console.error("DB Error:", dbError);

          // DB 저장 실패 시 Storage 파일 삭제
          await supabase.storage
            .from("gallery")
            .remove([fileName]);

          throw dbError;
        }
      }

      alert(`${files.length}개 업로드 완료`);

      e.target.value = "";

      onUploaded?.();
    } catch (error: any) {
      console.error(error);

      alert(
        error?.message ||
          "업로드 중 오류가 발생했습니다."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <label
      className="
        flex flex-col
        items-center justify-center
        w-full

        my-8
        py-8
        lg:my-0

        rounded-3xl
        border-2 border-dashed

        border-[var(--primary-soft)]/30
        bg-[var(--bg-sub)]

        cursor-pointer
        transition-all

        hover:border-[var(--primary)]

        disabled:pointer-events-none
      "
    >
      <Upload
        className="
          w-8 h-8
          text-[var(--primary)]
        "
      />

      <p className="font-medium">
        {loading
          ? "업로드 중..."
          : "팬아트 업로드"}
      </p>

      <p className="mt-1 text-xs text-[var(--text-sub)]">
        여러 파일 선택 가능 · PNG · JPG · WEBP · GIF
        (파일당 최대 10MB)
      </p>

      <input
        hidden
        type="file"
        accept="image/*"
        multiple
        disabled={loading}
        onChange={handleUpload}
      />
    </label>
  );
}