export interface Notice {
  title: string;
  items: string[];
}

export const NOTICES: Notice[] = [
  {
    title: "컨텐츠 재생",
    items: [
      "YouTube 및 SOOP VOD 링크를 등록하여 재생할 수 있습니다.",
    ],
  },
  {
    title: "방명록",
    items: [
      "니니밍에게 축하와 응원의 메시지를 남겨주세요!",
    ],
  },
  {
    title: "팬아트 갤러리",
    items: [
      "팬아트, AI 사진 등을 업로드할 수 있습니다.",
      "다양한 팬아트를 감상하고 좋아요를 눌러보세요!"
    ],
  },
];
