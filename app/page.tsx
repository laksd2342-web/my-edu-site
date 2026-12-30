"use client";

import Image from "next/image";
import { useState } from "react";

type Material = {
  id: number;
  title: string;
  unit: string;
  type: "슬라이드" | "웹앱";
  subInfo: string;
  thumbnail?: string; // public/images/ 폴더에 넣은 이미지 경로 (예: "/images/thumb1.png")
  badge: string;
  link: string;
  featured?: boolean;
  actionLabel?: string;
  folder?: string;
};

type FolderCard = {
  id: number;
  title: string;
  type: "웹앱";
  subInfo: string;
  thumbnail?: string;
  badge: string;
  kind: "folder";
};

type DisplayItem = Material | FolderCard;

const ORTHOGRAPHIC_FOLDER_NAME = "정투상도 학습 웹앱";

export default function Home() {
  const [selectedUnit, setSelectedUnit] = useState<string>("전체");
  const [selectedType, setSelectedType] = useState<string>("전체");
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);

  const units = [
    "1단원. 제조 기술",
    "2단원. 건설 기술",
    "3단원. 통신 기술",
    "4단원. 수송 기술",
    "5단원. 생명 기술",
    "6. 담임용 웹앱",
    "7. 서논술형 평가도구",
    "8. 가정단원",
  ];

  // 수업 자료 데이터 (여기에 자료를 계속 추가하시면 됩니다)
  const materials: Material[] = [
    {
      id: 1,
      title: "제품의 설계와 제작 · 1~5차시 수업",
      unit: "1단원. 제조 기술",
      type: "슬라이드",
      subInfo: "슬라이드 · 제조 기술",
      thumbnail: "",
      badge: "제조",
      link: "#",
      featured: true,
    },
    {
      id: 2,
      title: "3D 재료 실험실 시뮬레이션",
      unit: "1단원. 제조 기술",
      type: "웹앱",
      subInfo: "웹앱 · 재료의 특성과 활용",
      thumbnail: "",
      badge: "웹앱",
      link: "#",
      featured: true,
    },
    {
      id: 13,
      title: "정투상도 교육 시뮬레이터",
      unit: "1단원. 제조 기술",
      type: "웹앱",
      subInfo: "웹앱 · 3D 모델과 평면도·정면도·우측면도 및 숨은선 이해",
      thumbnail: "",
      badge: "웹앱",
      link: "/orthographic/1-orthographic-projection.html",
      featured: true,
      folder: ORTHOGRAPHIC_FOLDER_NAME,
    },
    {
      id: 14,
      title: "나만의 정투상도 만들기",
      unit: "1단원. 제조 기술",
      type: "웹앱",
      subInfo: "웹앱 · 3D 블록 조립과 투상도 제작",
      thumbnail: "",
      badge: "웹앱",
      link: "/orthographic/2-block-building.html",
      featured: true,
      folder: ORTHOGRAPHIC_FOLDER_NAME,
    },
    {
      id: 15,
      title: "정투상도 방탈출 게임",
      unit: "1단원. 제조 기술",
      type: "웹앱",
      subInfo: "웹앱 · 목표 도면에 맞춰 블록을 조립하는 단계별 퀴즈",
      thumbnail: "",
      badge: "웹앱",
      link: "/orthographic/3-reverse-engineering.html",
      featured: true,
      folder: ORTHOGRAPHIC_FOLDER_NAME,
    },
    {
      id: 3,
      title: "건설 구조물의 원리와 친환경 건축",
      unit: "2단원. 건설 기술",
      type: "슬라이드",
      subInfo: "슬라이드 · 건설 기술",
      thumbnail: "",
      badge: "건설",
      link: "#",
      featured: true,
    },
    {
      id: 4,
      title: "교량 하중 버티기 실험실",
      unit: "2단원. 건설 기술",
      type: "웹앱",
      subInfo: "웹앱 · 구조물 설계 실습",
      thumbnail: "",
      badge: "웹앱",
      link: "#",
      featured: true,
    },
    {
      id: 5,
      title: "정보 통신의 발달과 미디어 보안",
      unit: "3단원. 통신 기술",
      type: "슬라이드",
      subInfo: "슬라이드 · 통신 기술",
      thumbnail: "",
      badge: "통신",
      link: "#",
      featured: true,
    },
    {
      id: 6,
      title: "이진수 암호 해독기",
      unit: "3단원. 통신 기술",
      type: "웹앱",
      subInfo: "웹앱 · 디지털 신호 이해",
      thumbnail: "",
      badge: "웹앱",
      link: "#",
      featured: true,
    },
    {
      id: 7,
      title: "수송 수단의 발달과 미래 모빌리티",
      unit: "4단원. 수송 기술",
      type: "슬라이드",
      subInfo: "슬라이드 · 수송 기술",
      thumbnail: "",
      badge: "수송",
      link: "#",
      featured: true,
    },
    {
      id: 8,
      title: "수송 타임머신 & 엔진 실험실",
      unit: "4단원. 수송 기술",
      type: "웹앱",
      subInfo: "웹앱 · 동력 발생 원리",
      thumbnail: "",
      badge: "웹앱",
      link: "#",
      featured: true,
    },
    {
      id: 9,
      title: "생명 기술의 활용과 적정 기술",
      unit: "5단원. 생명 기술",
      type: "슬라이드",
      subInfo: "슬라이드 · 생명 기술",
      thumbnail: "",
      badge: "생명",
      link: "#",
      featured: true,
    },
    {
      id: 10,
      title: "그린시티 에너지 연구소",
      unit: "5단원. 생명 기술",
      type: "웹앱",
      subInfo: "웹앱 · 친환경 에너지",
      thumbnail: "",
      badge: "웹앱",
      link: "#",
      featured: true,
    },
    {
      id: 11,
      title: "학급 자리 배치 도우미",
      unit: "6. 담임용 웹앱",
      type: "웹앱",
      subInfo: "도구 · 교사용 학급 운영",
      thumbnail: "",
      badge: "담임",
      link: "/seat.html",
      featured: true,
    },
    {
      id: 18,
      title: "바둑알까기 자리배치",
      unit: "6. 담임용 웹앱",
      type: "웹앱",
      subInfo: "도구 · 바둑알까기 방식의 학급 자리 배치",
      thumbnail: "",
      badge: "담임",
      link: "/baduk-seat.html",
      featured: true,
    },
    {
      id: 12,
      title: "수업 타이머 & 랜덤 발표 뽑기",
      unit: "6. 담임용 웹앱",
      type: "웹앱",
      subInfo: "도구 · 교실 수업 지원",
      thumbnail: "",
      badge: "담임",
      link: "#",
      featured: true,
    },
    {
      id: 17,
      title: "서논술형 평가도구",
      unit: "7. 서논술형 평가도구",
      type: "웹앱",
      subInfo: "웹앱 · 서논술형 평가",
      thumbnail: "",
      badge: "평가도구",
      link: "https://ksdkimsundo619.lovable.app/",
      featured: true,
      actionLabel: "사이트 열기",
    },
    {
      id: 19,
      title: "주거 시뮬레이션",
      unit: "8. 가정단원",
      type: "웹앱",
      subInfo: "웹앱 · 주거 공간 구성 및 시뮬레이션",
      thumbnail: "",
      badge: "가정",
      link: "/housing-simulation.html",
      featured: true,
      folder: "1. 주(宙)",
    },
    {
      id: 20,
      title: "인테리어 평면도 만들기",
      unit: "8. 가정단원",
      type: "웹앱",
      subInfo: "웹앱 · 가구와 전자제품을 배치해 평면도 설계",
      thumbnail: "",
      badge: "가정",
      link: "/interior-floorplan.html",
      featured: true,
      folder: "1. 주(宙)",
    },
  ];

  // 선택된 단원과 유형에 맞춰 자료 필터링
  const filteredMaterials = materials.filter((item) => {
    const matchUnit = selectedUnit === "전체" || item.unit === selectedUnit;
    const matchType = selectedType === "전체" || item.type === selectedType;
    return matchUnit && matchType;
  });

  const folderCards = filteredMaterials.reduce<Map<string, FolderCard>>(
    (cards, item) => {
      if (!item.folder || cards.has(item.folder)) {
        return cards;
      }

      const folderItemCount = filteredMaterials.filter(
        (material) => material.folder === item.folder,
      ).length;
      cards.set(item.folder, {
        id: item.id,
        title: item.folder,
        type: "웹앱",
        subInfo:
          item.folder === ORTHOGRAPHIC_FOLDER_NAME
            ? `폴더 · ${item.folder} ${folderItemCount}개`
            : `폴더 · ${folderItemCount}개 자료`,
        thumbnail:
          item.folder === ORTHOGRAPHIC_FOLDER_NAME
            ? "/images/orthographic-thumb.svg"
            : undefined,
        badge: "폴더",
        kind: "folder",
      });

      return cards;
    },
    new Map(),
  );

  const visibleMaterials: DisplayItem[] = selectedFolder
    ? filteredMaterials.filter((item) => item.folder === selectedFolder)
    : filteredMaterials.reduce<DisplayItem[]>((items, item) => {
        if (!item.folder) {
          items.push(item);
        } else if (
          !items.some(
            (displayItem) =>
              "kind" in displayItem &&
              displayItem.kind === "folder" &&
              displayItem.title === item.folder,
          )
        ) {
          const folderCard = folderCards.get(item.folder);
          if (folderCard) {
            items.push(folderCard);
          }
        }

        return items;
      }, []);

  return (
    <div className="min-h-screen bg-[#f7f7f5] text-slate-800 flex flex-col md:flex-row">
      {/* 왼쪽 사이드바 */}
      <aside className="w-full md:w-64 bg-white border-b md:border-b-0 md:border-r border-slate-200 p-5 flex-shrink-0 md:sticky md:top-0 md:h-screen overflow-y-auto">
        <div className="mb-5">
          <button
            onClick={() => {
              setSelectedUnit("전체");
              setSelectedType("전체");
              setSelectedFolder(null);
            }}
            className="text-left"
          >
            <h2 className="font-bold text-base text-slate-900">김선도T 수업자료실</h2>
            <p className="text-xs text-slate-500 mt-0.5">중학교 기술·가정 · 담임업무 모음</p>
          </button>
        </div>

        {/* 유형 필터 알약 버튼 */}
        <div className="flex flex-wrap gap-1.5 mb-5 pb-4 border-b border-slate-100">
          {["전체", "슬라이드", "웹앱"].map((type) => (
            <button
              key={type}
              onClick={() => {
                setSelectedType(type);
                setSelectedFolder(null);
              }}
              className={`px-2.5 py-1 rounded-full text-xs font-medium transition ${
                selectedType === type
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* 단원별 목차 */}
        <nav className="space-y-1">
          <button
            onClick={() => {
              setSelectedUnit("전체");
              setSelectedFolder(null);
            }}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition flex items-center justify-between ${
              selectedUnit === "전체"
                ? "bg-slate-100 text-slate-900 font-semibold"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            <span>전체 대표 자료</span>
            <span className="text-xs text-slate-400">{materials.length}</span>
          </button>

          <div className="pt-3 pb-1 px-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            교과 단원 및 도구
          </div>

          {units.map((unit) => {
            const count = materials.filter((m) => m.unit === unit).length;
            return (
              <button
                key={unit}
                onClick={() => {
                  setSelectedUnit(unit);
                  setSelectedFolder(null);
                }}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition flex items-center justify-between ${
                  selectedUnit === unit
                    ? "bg-blue-50 text-blue-700 font-semibold"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                <span className="truncate">{unit}</span>
                <span className="text-xs text-slate-400">{count}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* 오른쪽 메인 콘텐츠 영역 */}
      <main className="flex-1 p-6 md:p-12 max-w-6xl">
        {/* 상단 타이틀 소개 영역 */}
        <header className="mb-10 pb-8 border-b border-slate-200">
          <p className="text-xs font-semibold tracking-widest text-slate-400 uppercase mb-2">
            TECHNOLOGY CLASS MATERIALS
          </p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
            김선도T 수업자료실
          </h1>
          <p className="text-slate-600 text-sm md:text-base max-w-2xl leading-relaxed">
            수업 시간에 실제로 사용하는 슬라이드와 실습 웹앱, 학급 운영 도구를 모았습니다.
            아래 자료를 둘러보시거나, 왼쪽 목록에서 단원별로 찾아보세요.
          </p>
          <p className="text-xs text-slate-400 mt-3">
            자료 {materials.length}개 · 중학교 기술·가정 · 상시 업데이트
          </p>
        </header>

        {/* 섹션 제목 */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-slate-900">
            {selectedFolder ||
              (selectedUnit === "전체" ? "대표 자료" : selectedUnit)}
            {selectedType !== "전체" && ` · ${selectedType}`}
          </h2>
          <span className="text-xs text-slate-500">
            {visibleMaterials.length}개의 자료
          </span>
        </div>

        {selectedFolder && (
          <button
            type="button"
            onClick={() => setSelectedFolder(null)}
            className="mb-4 text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            ← 목록으로 돌아가기
          </button>
        )}

        {/* 3열 썸네일 카드 그리드 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleMaterials.map((item) => {
            const cardContent = (
              <>
              {/* 상단 16:9 썸네일 미리보기 영역 */}
              <div className="aspect-video w-full bg-slate-100 border-b border-slate-100 relative overflow-hidden flex items-center justify-center">
                {item.thumbnail ? (
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition duration-300"
                  />
                ) : (
                  /* 썸네일 이미지가 없을 때 표시되는 깔끔한 기본 미리보기 */
                  <div
                    className={`w-full h-full flex flex-col items-center justify-center p-4 text-center ${
                      item.type === "슬라이드"
                        ? "bg-gradient-to-br from-slate-100 to-blue-50 text-slate-600"
                        : "bg-gradient-to-br from-slate-800 to-slate-900 text-white"
                    }`}
                  >
                    <span className="text-2xl mb-1.5">
                      {"kind" in item
                        ? "📁"
                        : item.type === "슬라이드"
                          ? "📊"
                          : "💻"}
                    </span>
                    <span className="text-xs font-medium opacity-80 line-clamp-1 px-2">
                      {item.title}
                    </span>
                  </div>
                )}
              </div>

              {/* 하단 텍스트 정보 영역 */}
              <div className="p-4 flex items-start justify-between gap-3 flex-1">
                <div>
                  <p className="text-[11px] text-slate-400 font-medium mb-1">
                    {item.subInfo}
                  </p>
                  <h3 className="text-sm font-bold text-slate-800 group-hover:text-blue-600 transition leading-snug">
                    {item.title}
                  </h3>
                  {"actionLabel" in item && item.actionLabel && (
                    <span className="mt-3 inline-flex items-center rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition group-hover:bg-blue-700">
                      {item.actionLabel} <span aria-hidden="true" className="ml-1">↗</span>
                    </span>
                  )}
                </div>
                <span
                  className={`shrink-0 text-[11px] font-semibold px-2 py-1 rounded-md ${
                    "kind" in item
                      ? "bg-amber-50 text-amber-700"
                      : item.type === "슬라이드"
                        ? "bg-blue-50 text-blue-600"
                        : "bg-emerald-50 text-emerald-700"
                  }`}
                >
                  {item.badge}
                </span>
              </div>
              </>
            );

            if (!("link" in item)) {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedFolder(item.title)}
                  className="group w-full text-left bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-0.5 transition duration-200 flex flex-col"
                >
                  {cardContent}
                </button>
              );
            }

            return (
              <a
                key={item.id}
                href={item.link}
                target={item.link.startsWith("http") ? "_blank" : "_self"}
                rel="noopener noreferrer"
                className="group bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-0.5 transition duration-200 flex flex-col"
              >
                {cardContent}
              </a>
            );
          })}
        </div>
      </main>
    </div>
  );
}