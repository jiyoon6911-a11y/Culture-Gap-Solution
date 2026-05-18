import React from "react";
import { motion } from "motion/react";
import { 
  BookOpen, 
  Target, 
  Database, 
  BarChart3, 
  Calendar, 
  FileText, 
  Users, 
  ExternalLink,
  ChevronRight,
  Info,
  Layers,
  MapPin
} from "lucide-react";

const Section = ({ id, label, title, children, className = "" }: { id: string, label: string, title: string, children: React.ReactNode, className?: string }) => (
  <motion.section 
    id={id}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    className={`academic-border px-4 md:px-8 py-20 ${className}`}
  >
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-12">
      <div className="lg:col-span-1">
        <span className="section-label">{label}</span>
        <h2 className="text-3xl md:text-4xl text-slate-900 leading-tight">
          {title}
        </h2>
      </div>
      <div className="lg:col-span-3">
        {children}
      </div>
    </div>
  </motion.section>
);

export default function App() {
  const team = [
    { name: "이무원", role: "Team Member" },
    { name: "정재훈", role: "Team Member" },
    { name: "조영은", role: "Team Member" },
    { name: "허준희", role: "Team Member" },
    { name: "홍지윤", role: "Team Member" }
  ];

  return (
    <div className="min-h-screen bg-white selection:bg-blue-100 selection:text-blue-900">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-700 rounded-sm flex items-center justify-center">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight">Culture Gap Solution</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-widest font-semibold text-slate-500">
            <a href="#background" className="hover:text-blue-700 transition-colors">Background</a>
            <a href="#questions" className="hover:text-blue-700 transition-colors">Research</a>
            <a href="#methods" className="hover:text-blue-700 transition-colors">Methods</a>
            <a href="#expected" className="hover:text-blue-700 transition-colors">Impact</a>
            <a href="#schedule" className="hover:text-blue-700 transition-colors">Schedule</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-widest rounded-full mb-6">
              지역혁신연구방법론 | 기말 프로젝트 기획안
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-medium text-slate-900 mb-8 leading-[0.9] tracking-tighter"
          >
            지역 문화 인프라 격차와<br/>
            <span className="blue-point italic">청년 디지털 문화 소비</span>의 관계
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="max-w-2xl mx-auto text-lg text-slate-600 mb-12 font-serif leading-relaxed"
          >
            2025 국민문화예술활동조사를 활용한 실증 분석을 통해<br/>
            디지털 콘텐츠가 지역 간 문화 격차를 해소하는지, 혹은 강화하는지 검증합니다.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap justify-center gap-x-8 gap-y-4 pt-12 border-t border-slate-100"
          >
            <div className="text-left">
              <span className="block text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">TEAM</span>
              <span className="text-slate-800 font-medium">안경잡이 팀</span>
            </div>
            <div className="text-left">
              <span className="block text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">MEMBERS</span>
              <span className="text-slate-800 font-medium whitespace-nowrap">이무원 · 정재훈 · 조영은 · 허준희 · 홍지윤</span>
            </div>
            <div className="text-left">
              <span className="block text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">PERIOD</span>
              <span className="text-slate-800 font-medium">2026년 1학기</span>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-32">
        <Section id="background" label="01 Background" title="연구 배경 및 목적">
          <div className="space-y-12">
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Info className="w-5 h-5 text-blue-700" />
                현황 및 문제의식
              </h3>
              <p className="text-slate-600 leading-relaxed font-serif text-lg">
                우리나라는 문화 인프라의 수도권 집중이 심화되어 있습니다. 「2023년 기준 지역문화실태조사(2025)」에 따르면 수도권의 지역문화지수는 0.292인 반면 비수도권은 -0.118로 나타났으며, 지자체 재정자립도가 낮을수록 문화지수 또한 낮아지는 경향을 보였습니다. 
              </p>
              <div className="mt-6 p-6 bg-slate-50 border-l-4 border-blue-700">
                <p className="text-slate-700 italic">
                  "비수도권 지역은 물리적 거리와 재정 여건의 한계로 문화 향유 기회에서 구조적으로 불리한 위치에 놓여 있습니다."
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-8 border border-slate-100 rounded-xl hover:shadow-xl hover:shadow-blue-500/5 transition-all">
                <div className="mb-4 text-blue-700">
                  <BookOpen className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold mb-2">보완 가설 (Complementary)</h4>
                <p className="text-slate-500 text-sm leading-relaxed">
                  디지털 문화 콘텐츠가 "공간을 초월한 문화 향유"를 가능하게 하여 지역 문화 격차를 해소한다는 관점
                </p>
              </div>
              <div className="p-8 border border-slate-100 rounded-xl hover:shadow-xl hover:shadow-blue-500/5 transition-all">
                <div className="mb-4 text-blue-700">
                  <Layers className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold mb-2">누적 가설 (Cumulative)</h4>
                <p className="text-slate-500 text-sm leading-relaxed">
                  이미 문화 향유가 활발한 사람이 디지털도 더 많이 소비함으로써 격차를 오히려 강화한다는 관점
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-700" />
                연구 목적
              </h3>
              <ul className="space-y-4">
                {[
                  "청년의 오프라인 문화 향유와 디지털 문화 소비(OTT 이용)의 실증적 규명",
                  "OTT 이용 경험이 오프라인 문화 향유 행태에 미치는 차이 검증",
                  "거주지 유형(동부/읍면부)에 따른 디지털 문화 소비 격차의 유의성 확인"
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-4 items-start">
                    <span className="w-6 h-6 flex-shrink-0 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-[10px] font-bold">
                      {idx + 1}
                    </span>
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section id="questions" label="02 Research" title="연구 질문 및 가설" className="bg-slate-50/50">
          <div className="space-y-16">
            <div className="text-center mb-12">
              <p className="text-blue-700 font-bold text-xl font-serif">
                "문화 사막 지역의 청년일수록 디지털 문화 소비로 대체하는가,<br/> 
                아니면 문화 향유가 활발한 청년이 디지털도 더 많이 소비하는가?"
              </p>
            </div>

            <div className="space-y-12">
              {/* RQ1 */}
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 text-[10px] font-bold rounded uppercase tracking-wider">RQ1</span>
                  <h4 className="text-lg font-bold">양적 관계 분석</h4>
                </div>
                <p className="text-slate-600 mb-6">오프라인 문화 직접 관람 횟수와 문화공간 방문 횟수 사이의 관계는?</p>
                <div className="grid md:grid-cols-2 gap-6 bg-slate-50 p-4 rounded-lg">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">통계 검정</span>
                    <p className="text-sm font-medium">Pearson r + Spearman ρ 상관분석</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">가설</span>
                    <p className="text-sm font-medium">H1₁: 두 변수 간 유의한 상관관계가 존재한다.</p>
                  </div>
                </div>
              </div>

              {/* RQ2 */}
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 text-[10px] font-bold rounded uppercase tracking-wider">RQ2</span>
                  <h4 className="text-lg font-bold">집단 비교 분석 (대체 vs 보완)</h4>
                </div>
                <p className="text-slate-600 mb-6">OTT 이용 경험 유무에 따른 오프라인 관람 횟수의 차이는?</p>
                <div className="grid md:grid-cols-2 gap-6 bg-slate-50 p-4 rounded-lg">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">통계 검정</span>
                    <p className="text-sm font-medium">독립표본 t-test (Welch's t-test)</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">가설</span>
                    <p className="text-sm font-medium">H2₁: OTT 이용 집단과 비이용 집단 간 평균 차이가 존재한다.</p>
                  </div>
                </div>
              </div>

              {/* RQ3 */}
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 text-[10px] font-bold rounded uppercase tracking-wider">RQ3</span>
                  <h4 className="text-lg font-bold">독립성 검정 (문화 사막 가설)</h4>
                </div>
                <p className="text-slate-600 mb-6">거주지 유형(동부 vs 읍면부)과 OTT 이용 경험은 독립인가?</p>
                <div className="grid md:grid-cols-2 gap-6 bg-slate-50 p-4 rounded-lg">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">통계 검정</span>
                    <p className="text-sm font-medium">카이제곱 (χ²) 독립성 검정</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">가설</span>
                    <p className="text-sm font-medium">H3₁: 거주지 유형에 따라 OTT 이용률에 유전적 차이가 있다.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Section>

        <Section id="methods" label="03 Methodology" title="데이터 및 분석 방법">
          <div className="space-y-12">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-1 space-y-4">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Database className="w-5 h-5 text-blue-700" />
                  데이터 출처
                </h3>
                <div className="bg-blue-50 border border-blue-100 p-6 rounded-xl">
                  <p className="font-bold text-blue-900 mb-2">2025 국민문화예술활동조사</p>
                  <ul className="text-sm text-blue-800 space-y-1 opacity-90">
                    <li>• 수행: 한국문화관광연구원(KCTI)</li>
                    <li>• 근거: 국가승인통계 제113001호</li>
                    <li>• 표본: 10,000가구 / 유효응답 10,040명</li>
                    <li>• 조사: 1:1 가구방문 면접조사(TAPI)</li>
                  </ul>
                </div>
              </div>
              <div className="flex-1 space-y-4">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-700" />
                  분석 대상 (청년)
                </h3>
                <div className="p-6 border border-slate-100 rounded-xl">
                  <p className="text-3xl font-display font-medium text-slate-900 mb-2">20 – 39세</p>
                  <p className="text-slate-500 text-sm">
                    전체 표본 중 약 30-35% (약 3,000~3,500명) 추정
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-700" />
                분석 절차
              </h3>
              <div className="relative pl-8 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[1px] before:bg-slate-200">
                {[
                  { step: "STEP 1", title: "데이터 수집", desc: "KCTI 문화예술지식정보시스템 원자료 및 코딩북 다운로드" },
                  { step: "STEP 2", title: "데이터 정제", desc: "청년 필터링, 결측치 처리, 파생변수 생성 및 인코딩" },
                  { step: "STEP 3", title: "탐색적 자료 분석", desc: "기술 통계, 분포 시각화 및 정규성 검정 (Shapiro-Wilk)" },
                  { step: "STEP 4", title: "가설 검정", desc: "RQ1/RQ2/RQ3별 통계 분석 및 효과크기 산출" },
                  { step: "STEP 5", title: "결과 해석 및 시각화", desc: "본 기획안의 정책적 시사점 도출 및 가설 결론 확정" }
                ].map((item, idx) => (
                  <div key={idx} className="relative">
                    <div className="absolute -left-[27px] top-1 w-5 h-5 rounded-full bg-white border-2 border-blue-700 z-10" />
                    <div>
                      <span className="text-[10px] font-bold text-blue-700 uppercase tracking-widest">{item.step}</span>
                      <h4 className="font-bold text-slate-900">{item.title}</h4>
                      <p className="text-slate-500 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        <Section id="expected" label="04 Impact" title="기대효과 및 한계" className="bg-slate-50/50">
          <div className="space-y-12">
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "학술적 기여", text: "디지털 문화 소비의 '대체 vs 보완' 가설을 국가 승인 통계로 직접 검증" },
                { title: "정책적 기여", text: "비수도권 청년을 위한 디지털 문화 정책(문화누리카드 등)의 근거 제시" },
                { title: "실무적 기여", text: "OTT 사업자의 지역별·세대별 맞춤 전략 수립을 위한 데이터 기반 인사이트" }
              ].map((item, idx) => (
                <div key={idx} className="bg-white p-6 rounded-xl border border-slate-100">
                  <h4 className="font-bold text-blue-700 mb-2">{item.title}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>

            <div className="p-8 bg-white rounded-2xl border border-slate-100">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-red-900">
                <Info className="w-5 h-5 text-red-700" />
                연구의 한계
              </h3>
              <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
                {[
                  "측정 방식의 한계 (자유 응답 vs 구간 응답)",
                  "OTT 변수의 단순성 (이용 유무만 측정)",
                  "인과 추론의 한계 (상관성 위주 분석)",
                  "단년도 분석의 한계 (추세 변화 파악 어려움)",
                  "자기보고 편향 문제",
                  "지역 단위 분석의 세밀성 부족"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-sm text-slate-600">
                    <div className="w-1.5 h-1.5 bg-red-200 rounded-full" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        <Section id="schedule" label="05 Execution" title="연구 일정 및 산출물">
          <div className="space-y-12">
            <div className="overflow-hidden border border-slate-200 rounded-xl">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4 font-bold text-slate-400 uppercase tracking-widest text-[10px]">Week</th>
                    <th className="px-6 py-4 font-bold text-slate-400 uppercase tracking-widest text-[10px]">Phase</th>
                    <th className="px-6 py-4 font-bold text-slate-400 uppercase tracking-widest text-[10px]">Activities</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    { w: "1", p: "주제 확정", a: "선행연구 검토 및 RQ 확정" },
                    { w: "2", p: "데이터 전처리", a: "KCTI 원자료 다운로드 및 필터링" },
                    { w: "3", p: "EDA", a: "기술통계 및 시각화 분석" },
                    { w: "4", p: "가설 검정", a: "상관분석, t-test, 카이제곱 수행" },
                    { w: "5", p: "해석 및 시각화", a: "시사점 도출 및 그래픽 제작" },
                    { w: "6", p: "최종 정리", a: "보고서 완성 및 발표 준비" }
                  ].map((row, idx) => (
                    <tr key={idx} className="hover:bg-blue-50/30 transition-colors">
                      <td className="px-6 py-3 font-medium text-blue-700">{row.w}</td>
                      <td className="px-6 py-3 font-bold">{row.p}</td>
                      <td className="px-6 py-3 text-slate-500">{row.a}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid md:grid-cols-4 gap-4">
              {[
                { icon: <FileText />, title: "연구보고서", ext: ".docx" },
                { icon: <ExternalLink />, title: "분석 코드", ext: "Colab" },
                { icon: <Database />, title: "분석 데이터", ext: ".csv" },
                { icon: <Layers />, title: "발표 자료", ext: ".pptx" }
              ].map((item, idx) => (
                <div key={idx} className="p-4 bg-slate-50 rounded-lg flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-md flex items-center justify-center text-blue-700 shadow-sm">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">{item.title}</p>
                    <p className="text-[10px] text-slate-400 font-mono uppercase">{item.ext}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section id="references" label="06 Bibliography" title="참고 문헌">
          <div className="space-y-8 font-serif text-slate-600 text-sm leading-relaxed">
            <div>
              <h4 className="text-slate-900 font-bold mb-4 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-700" />
                국내 문헌
              </h4>
              <ul className="space-y-3">
                <li>문화체육관광부. (2025). 2023년 기준 지역문화실태조사.</li>
                <li>오윤석. (2022). 세대별 OTT 서비스 이용 현황 (KISDI STAT Report 22-19). 정보통신정책연구원.</li>
                <li>한국문화관광연구원. (2026). 2025 국민문화예술활동조사. 문화체육관광부.</li>
                <li>한지형, 고대균. (2022). 연령대별 소비자의 OTT 서비스 이용행태 분석. 소비자정책교육연구, 18(4), 1-29.</li>
              </ul>
            </div>
            <div>
              <h4 className="text-slate-900 font-bold mb-4 flex items-center gap-2">
                <ExternalLink className="w-4 h-4 text-blue-700" />
                국외 문헌
              </h4>
              <ul className="space-y-3">
                <li>Chakraborty, D., et al. (2023). Watching is valuable: Consumer views – content consumption on OTT platforms. Journal of Retailing and Consumer Services, 70, 103148.</li>
                <li>van Deursen, A. J. A. M., & van Dijk, J. A. G. M. (2014). The digital divide shifts to differences in usage. New Media & Society, 16(3), 507-526.</li>
              </ul>
            </div>
            <div className="pt-8 border-t border-slate-100">
              <p className="text-[10px] text-slate-400 uppercase tracking-widest text-center">
                Built with Antigravity & Gemini for "Glasses" Team (안경잡이)
              </p>
            </div>
          </div>
        </Section>
      </main>

      {/* Floating Scroll to Top button could go here, or just simple footer */}
      <footer className="py-12 bg-slate-900 text-white px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h5 className="font-display font-medium text-xl mb-2">Culture Gap Solution</h5>
            <p className="text-slate-400 text-xs tracking-wide">지역혁신연구방법론 | 2026 Spring Project</p>
          </div>
          <div className="flex gap-4">
            {team.map((m, i) => (
              <span key={i} className="text-slate-400 text-[10px] font-semibold border border-slate-800 px-2 py-1 rounded">
                {m.name}
              </span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

