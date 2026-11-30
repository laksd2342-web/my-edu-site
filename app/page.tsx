export default function Home() {
  const units = [
    {
      id: 1,
      title: "1단원. 제조 기술",
      desc: "제품의 설계와 제작 과정 이해",
      slides: [
        { name: "1-1. 제조 기술의 세계", link: "#" },
        { name: "1-2. 제품 설계와 제작", link: "#" },
      ],
      webapps: [
        { name: "제조 공정 시뮬레이션", link: "#" },
      ],
    },
    {
      id: 2,
      title: "2단원. 건설 기술",
      desc: "건설 구조물의 원리와 친환경 건축",
      slides: [
        { name: "2-1. 건설 기술의 이해", link: "#" },
        { name: "2-2. 구조물의 설계와 시공", link: "#" },
      ],
      webapps: [
        { name: "교량 하중 실험 웹앱", link: "#" },
      ],
    },
    {
      id: 3,
      title: "3단원. 통신 기술",
      desc: "정보 통신의 발달과 미디어 활용",
      slides: [
        { name: "3-1. 정보 통신 기술의 원리", link: "#" },
        { name: "3-2. 미디어와 정보 보안", link: "#" },
      ],
      webapps: [
        { name: "이진수 암호 해독기", link: "#" },
      ],
    },
    {
      id: 4,
      title: "4단원. 수송 기술",
      desc: "수송 수단의 원리와 미래 모빌리티",
      slides: [
        { name: "4-1. 수송 수단의 발달", link: "#" },
        { name: "4-2. 친환경 미래 수송", link: "#" },
      ],
      webapps: [
        { name: "작용·반작용 로켓 실험", link: "#" },
      ],
    },
    {
      id: 5,
      title: "5단원. 생명 기술",
      desc: "생명 기술의 활용과 적정 기술 탐구",
      slides: [
        { name: "5-1. 생명 기술의 활용", link: "#" },
        { name: "5-2. 생명 윤리와 적정 기술", link: "#" },
      ],
      webapps: [
        { name: "적정 기술 아이디어 보드", link: "#" },
      ],
    },
    {
      id: 6,
      title: "6. 담임용 웹앱",
      desc: "학급 운영 도구 및 학생 활동 지원",
      slides: [
        { name: "학급 안내 및 조회·종례 자료", link: "#" },
      ],
      webapps: [
        { name: "자리 배치 / 랜덤 뽑기", link: "#" },
        { name: "수업 타이머 & 발표 도우미", link: "#" },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-tr from-amber-50 via-emerald-50 to-teal-100 p-8">
      <div className="max-w-5xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            김선도 선생님의 스마트 교수학습 놀이터
          </h1>
          <p className="text-slate-600">
            원하는 단원의 수업 슬라이드 또는 실습 웹앱을 선택해 참여해 보세요.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {units.map((unit) => (
            <div
              key={unit.id}
              className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between"
            >
              <div>
                <h2 className="text-xl font-bold text-slate-800 mb-1">{unit.title}</h2>
                <p className="text-slate-500 text-sm mb-5">{unit.desc}</p>

                {/* 📊 슬라이드 영역 */}
                <div className="mb-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-2">
                    📊 수업 슬라이드
                  </h3>
                  <div className="space-y-1.5">
                    {unit.slides.map((item, idx) => (
                      <a
                        key={idx}
                        href={item.link}
                        target={item.link.startsWith("http") ? "_blank" : "_self"}
                        rel="noopener noreferrer"
                        className="flex items-center justify-between w-full px-3 py-2 text-sm text-slate-700 bg-blue-50/70 hover:bg-blue-100 rounded-lg transition"
                      >
                        <span>{item.name}</span>
                        <span className="text-blue-600 font-semibold">→</span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* 💻 웹앱 영역 */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-600 mb-2">
                    💻 실습 웹앱
                  </h3>
                  <div className="space-y-1.5">
                    {unit.webapps.map((item, idx) => (
                      <a
                        key={idx}
                        href={item.link}
                        target={item.link.startsWith("http") ? "_blank" : "_self"}
                        rel="noopener noreferrer"
                        className="flex items-center justify-between w-full px-3 py-2 text-sm text-slate-700 bg-emerald-50/70 hover:bg-emerald-100 rounded-lg transition"
                      >
                        <span>{item.name}</span>
                        <span className="text-emerald-600 font-semibold">→</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}