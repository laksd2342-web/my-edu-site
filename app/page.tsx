export default function Home() {
  const units = [
    { id: 1, title: "1단원. 기술", desc: "슬라이드", link: "#" },
    { id: 2, title: "2단원. 가정", desc: "슬라이드", link: "#" },
    { id: 3, title: "3단원. 담임", desc: "웹앱", link: "#" },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-tr from-amber-50 via-emerald-50 to-teal-100 p-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            김선도 선생님의 스마트 교수학습 놀이터
          </h1>
          <p className="text-slate-600">
            원하는 단원을 선택해 학습 자료와 퀴즈에 참여해 보세요.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-3">
          {units.map((unit) => (
            <div key={unit.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition">
              <h2 className="text-xl font-semibold text-blue-600 mb-2">{unit.title}</h2>
              <p className="text-slate-600 text-sm mb-4">{unit.desc}</p>
              <a
                href={unit.link}
                className="inline-block bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                학습 시작하기 →
              </a>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}