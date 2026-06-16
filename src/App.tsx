import React, { useState, useMemo } from 'react';
import { MBTIType, InterestField } from './types';
import { MBTI_PROFILES } from './data/mbtiData';
import { getRecommendedCareers } from './data/careerRecommendData';
import MBTISelector from './components/MBTISelector';
import FieldSelector from './components/FieldSelector';
import PersonalityCard from './components/PersonalityCard';
import CareerCard from './components/CareerCard';
import { Sparkles, Wand2, Printer, User, FileText, Compass, Heart } from 'lucide-react';

export default function App() {
  // State definitions
  const [userName, setUserName] = useState<string>('홍길동');
  const [selectedMBTI, setSelectedMBTI] = useState<MBTIType>('INFJ');
  const [selectedField, setSelectedField] = useState<InterestField>('IT');

  // Compute results dynamically using Memoization
  const mbtiProfile = useMemo(() => MBTI_PROFILES[selectedMBTI], [selectedMBTI]);
  
  const recommendations = useMemo(() => {
    // Pass user name for deep custom personalization
    return getRecommendedCareers(selectedMBTI, selectedField, userName || '내담자');
  }, [selectedMBTI, selectedField, userName]);

  // Handle setting a random MBTI for gamified engagement
  const handleRandomize = () => {
    const keys = Object.keys(MBTI_PROFILES) as MBTIType[];
    const randomKey = keys[Math.floor(Math.random() * keys.length)];
    setSelectedMBTI(randomKey);
  };

  // Trigger print view
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-800 font-sans selection:bg-indigo-500 selection:text-white" id="main-application-view">
      {/* Decorative gradient orb shapes for rich tech aesthetic */}
      <div className="absolute top-0 left-0 right-0 h-96 bg-gradient-to-b from-indigo-100/40 via-violet-50/30 to-transparent -z-10 blur-3xl pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        
        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:items-center justify-between pb-8 border-b border-gray-200/80 gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="flex items-center gap-1 text-[10px] bg-indigo-150 text-indigo-700 font-bold px-2.5 py-1 rounded-full border border-indigo-200 uppercase tracking-widest">
                <Sparkles className="w-3 h-3 animate-pulse" /> Pathfinder v1.2
              </span>
              <span className="text-[10px] bg-slate-100 text-slate-600 font-bold px-2.5 py-1 rounded-full border border-slate-200 uppercase tracking-widest select-none">
                Local Database Only
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              MBTI 커리어 나침반
            </h1>
            <p className="text-sm sm:text-base text-gray-500 mt-1.5 font-medium">
              성격 유형과 학문 관심 분야를 통한 개인 융합형 평생 진로 네비게이터 설계서
            </p>
          </div>

          {/* Quick Actions Panel */}
          <div className="flex items-center gap-2" id="header-banner-buttons">
            <button
              onClick={handleRandomize}
              className="flex items-center gap-2 bg-white text-gray-700 border border-gray-200 hover:border-gray-300 hover:bg-gray-50 py-2.5 px-4 rounded-xl text-xs font-bold transition-all duration-200 shadow-3xs cursor-pointer select-none ring-1 ring-black/5"
              title="무작위 MBTI 유형 지정"
            >
              <Wand2 className="w-4 h-4 text-violet-500" />
              무작위 유형 테스트
            </button>
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 bg-slate-900 text-white hover:bg-slate-800 py-2.5 px-4 rounded-xl text-xs font-bold transition-all duration-200 shadow-md cursor-pointer select-none"
              title="진단 보고서 인쇄 및 PDF 저장"
            >
              <Printer className="w-4 h-4 text-slate-300" />
              진단서 인쇄 (PDF)
            </button>
          </div>
        </header>

        {/* Input Parameters Layout Block */}
        <section className="mb-10 p-6 bg-linear-to-r from-indigo-500/5 to-violet-500/5 border border-indigo-50/70 rounded-3xl" id="parameter-inputs-section">
          <div className="max-w-2xl">
            <h3 className="text-xs font-extrabold text-indigo-700 uppercase tracking-widest flex items-center gap-2 mb-3">
              <User className="w-4 h-4" />
              진담 대상자 이름 커스텀
            </h3>
            <p className="text-xs text-gray-400 mb-4 font-semibold">이름을 입력하시면 어울리는 학과 추천서에 맞춤 호칭이 삽입됩니다.</p>
            <div className="relative max-w-sm">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <User className="w-4 h-4 text-gray-400" />
              </div>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value.slice(0, 10))}
                placeholder="이름을 입력하세요 (최대 10자)"
                className="w-full bg-white border border-gray-200 rounded-xl py-2.5 pl-10 pr-4 text-sm font-bold text-gray-800 placeholder-gray-400 focus:outline-hidden focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition-all duration-150"
              />
            </div>
          </div>
        </section>

        {/* Core selectors */}
        <main className="space-y-10">
          
          {/* Step 1: MBTI selector */}
          <MBTISelector selectedMBTI={selectedMBTI} onChange={setSelectedMBTI} />

          {/* Step 2: Interest Field selector */}
          <FieldSelector selectedField={selectedField} onChange={setSelectedField} />

          {/* Divider Line */}
          <div className="border-t border-gray-200 my-10" />

          {/* Step 3: Analysis Results Dashboard */}
          <section className="space-y-10" id="analysis-dashboard-section">
            
            {/* Dashboard Section Title */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-black shadow-md shadow-indigo-600/10">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                    진단 분석 보고서 (Analysis Report)
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5 font-medium">
                    {userName || '학습자'} 님에게 가장 맞춤화된 성격적 성향 및 커리어 조율 결과입니다.
                  </p>
                </div>
              </div>
              
              <div className="font-mono text-[10px] bg-white border border-gray-200 py-1.5 px-3 rounded-lg text-gray-500 font-bold self-start sm:self-auto">
                ID: {selectedMBTI} - {selectedField}
              </div>
            </div>

            {/* Personality profiling details card */}
            <PersonalityCard mbti={selectedMBTI} />

            {/* Career Recommendations Section Header */}
            <div className="pt-5 pb-2">
              <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-500" />
                {mbtiProfile.nickname} 님의 연관 {selectedField} 커리어 추천 리포트
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                선택하신 관심 학문 분야 중에서 성격 가중 지표와 가장 높은 적합성 일치율을 기록한 상위 직군입니다.
              </p>
            </div>

            {/* Career Recommendations Grid (Top 2 Matching) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" id="recommended-careers-grid">
              {recommendations.map((recommendation, index) => (
                <CareerCard key={index} career={recommendation} rank={index} />
              ))}
            </div>

            {/* Extra Disclaimer notice card */}
            <div className="bg-slate-100/80 rounded-2xl p-5 border border-slate-200/60 max-w-4xl mx-auto text-center mt-12">
              <h4 className="text-xs font-extrabold text-slate-700 flex items-center justify-center gap-1.5 mb-1">
                진로 설정 유의 사항 및 면책 고지
              </h4>
              <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
                본 MBTI 커리어 추천 지능형 나침반 알고리즘은 16personalities 성격 이론과 한국 표준 직업분류를 결합하여 설계된 통계적 경향 리포트입니다. <br />
                직무 만족과 성공은 적성뿐 아니라 개인의 환경, 끝없는 노력, 관심 동기가 크게 작용하므로 본 문서는 진로 참고 보조장치로 유연하게 수용할 것을 제안합니다.
              </p>
            </div>

          </section>
        </main>

        {/* Footer Section */}
        <footer className="mt-20 pt-8 border-t border-gray-200 text-center flex flex-col items-center justify-between gap-4 text-xs text-gray-400 font-medium pb-12">
          <div className="flex items-center gap-1 select-none">
            <span>MBTI Career Recommendation Pathfinder</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <p>Designed for Student Academic Portfolio Showcase &copy; 2026. All rights reserved.</p>
            <p className="font-mono text-[10px] text-gray-300">Run entirely offline with client-side deterministic indexing engine</p>
          </div>
        </footer>

      </div>
    </div>
  );
}
