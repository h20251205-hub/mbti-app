import React, { useState } from 'react';
import { MBTIType } from '../types';
import { MBTI_PROFILES } from '../data/mbtiData';
import { Sparkles, Grid, Sliders, Check } from 'lucide-react';
import { motion } from 'motion/react';

interface MBTISelectorProps {
  selectedMBTI: MBTIType;
  onChange: (mbti: MBTIType) => void;
}

export default function MBTISelector({ selectedMBTI, onChange }: MBTISelectorProps) {
  const [activeTab, setActiveTab] = useState<'build' | 'grid'>('build');

  // Destructure the selected MBTI letters
  const currentLetters = selectedMBTI.split('') as [string, string, string, string];

  // Handler for individual letter toggle
  const toggleLetter = (index: number, val: string) => {
    const letters = [...currentLetters];
    letters[index] = val;
    onChange(letters.join('') as MBTIType);
  };

  // Groups of MBTI types
  const groups = [
    {
      title: '분석가형 (Analysts)',
      color: 'border-indigo-100 bg-indigo-50/30 text-indigo-700',
      tagColor: 'bg-indigo-100 text-indigo-800',
      activeColor: 'ring-2 ring-indigo-500 bg-indigo-50 text-indigo-900 border-indigo-400',
      types: ['INTJ', 'INTP', 'ENTJ', 'ENTP'] as MBTIType[]
    },
    {
      title: '외교관형 (Diplomats)',
      color: 'border-emerald-100 bg-emerald-50/30 text-emerald-700',
      tagColor: 'bg-emerald-100 text-emerald-800',
      activeColor: 'ring-2 ring-emerald-500 bg-emerald-50 text-emerald-900 border-emerald-400',
      types: ['INFJ', 'INFP', 'ENFJ', 'ENFP'] as MBTIType[]
    },
    {
      title: '관리자형 (Sentinels)',
      color: 'border-amber-100 bg-amber-50/30 text-amber-700',
      tagColor: 'bg-amber-100 text-amber-800',
      activeColor: 'ring-2 ring-amber-500 bg-amber-50 text-amber-900 border-amber-400',
      types: ['ISTJ', 'ISFJ', 'ESTJ', 'ESFJ'] as MBTIType[]
    },
    {
      title: '탐험가형 (Explorers)',
      color: 'border-rose-100 bg-rose-50/30 text-rose-700',
      tagColor: 'bg-rose-100 text-rose-800',
      activeColor: 'ring-2 ring-rose-500 bg-rose-50 text-rose-900 border-rose-400',
      types: ['ISTP', 'ISFP', 'ESTP', 'ESFP'] as MBTIType[]
    }
  ];

  return (
    <div className="w-full bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm" id="mbti-selector-card">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 pb-5 border-b border-gray-50 gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-500" />
            성격 유형(MBTI) 지정하기
          </h2>
          <p className="text-sm text-gray-500 mt-1">자신의 MBTI 유형을 직접 빌드하거나 한눈에 찾아보세요.</p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex bg-gray-50 p-1 rounded-xl self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('build')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium cursor-pointer transition-all duration-200 ${
              activeTab === 'build'
                ? 'bg-white text-gray-900 shadow-xs ring-1 ring-black/5'
                : 'text-gray-500 hover:text-gray-900'
            }`}
            id="tab-mbti-build"
          >
            <Sliders className="w-3.5 h-3.5" />
            직접 설계하기
          </button>
          <button
            onClick={() => setActiveTab('grid')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium cursor-pointer transition-all duration-200 ${
              activeTab === 'grid'
                ? 'bg-white text-gray-900 shadow-xs ring-1 ring-black/5'
                : 'text-gray-500 hover:text-gray-900'
            }`}
            id="tab-mbti-grid"
          >
            <Grid className="w-3.5 h-3.5" />
            16개 유형 그리드
          </button>
        </div>
      </div>

      {/* Selector Container */}
      <div className="min-h-[280px]">
        {activeTab === 'build' ? (
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4" id="mbti-builder-interface">
            {/* E vs I */}
            <div className="flex flex-col gap-2.5 p-3.5 bg-gray-50/55 rounded-2xl border border-gray-100">
              <span className="text-xs font-semibold text-gray-400">에너지 방향 (Energy)</span>
              <button
                onClick={() => toggleLetter(0, 'E')}
                className={`py-3.5 px-4 rounded-xl text-left transition-all duration-200 cursor-pointer ${
                  currentLetters[0] === 'E'
                    ? 'bg-indigo-600 text-white font-bold shadow-md shadow-indigo-600/10 scale-[1.02]'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-100'
                }`}
              >
                <div className="text-lg">E <span className="text-xs font-medium opacity-85 ml-1">외향형</span></div>
                <div className={`text-[10px] mt-0.5 leading-snug ${currentLetters[0] === 'E' ? 'text-white/80' : 'text-gray-400'}`}>
                  외부 사교, 활동적 경험 선호
                </div>
              </button>
              <button
                onClick={() => toggleLetter(0, 'I')}
                className={`py-3.5 px-4 rounded-xl text-left transition-all duration-200 cursor-pointer ${
                  currentLetters[0] === 'I'
                    ? 'bg-indigo-600 text-white font-bold shadow-md shadow-indigo-600/10 scale-[1.02]'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-100'
                }`}
              >
                <div className="text-lg">I <span className="text-xs font-medium opacity-85 ml-1">내향형</span></div>
                <div className={`text-[10px] mt-0.5 leading-snug ${currentLetters[0] === 'I' ? 'text-white/80' : 'text-gray-400'}`}>
                  내부 사색, 사적인 집중 선호
                </div>
              </button>
            </div>

            {/* N vs S */}
            <div className="flex flex-col gap-2.5 p-3.5 bg-gray-50/55 rounded-2xl border border-gray-100">
              <span className="text-xs font-semibold text-gray-400">정보 인식 (Information)</span>
              <button
                onClick={() => toggleLetter(1, 'N')}
                className={`py-3.5 px-4 rounded-xl text-left transition-all duration-200 cursor-pointer ${
                  currentLetters[1] === 'N'
                    ? 'bg-violet-600 text-white font-bold shadow-md shadow-violet-600/10 scale-[1.02]'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-100'
                }`}
              >
                <div className="text-lg">N <span className="text-xs font-medium opacity-85 ml-1">직관형</span></div>
                <div className={`text-[10px] mt-0.5 leading-snug ${currentLetters[1] === 'N' ? 'text-white/80' : 'text-gray-400'}`}>
                  비전향, 가능성과 패턴 탐색
                </div>
              </button>
              <button
                onClick={() => toggleLetter(1, 'S')}
                className={`py-3.5 px-4 rounded-xl text-left transition-all duration-200 cursor-pointer ${
                  currentLetters[1] === 'S'
                    ? 'bg-violet-600 text-white font-bold shadow-md shadow-violet-600/10 scale-[1.02]'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-100'
                }`}
              >
                <div className="text-lg">S <span className="text-xs font-medium opacity-85 ml-1">감각형</span></div>
                <div className={`text-[10px] mt-0.5 leading-snug ${currentLetters[1] === 'S' ? 'text-white/80' : 'text-gray-400'}`}>
                  현실 분석, 오감과 실질 사실
                </div>
              </button>
            </div>

            {/* T vs F */}
            <div className="flex flex-col gap-2.5 p-3.5 bg-gray-50/55 rounded-2xl border border-gray-100">
              <span className="text-xs font-semibold text-gray-400">의사 결정 (Decision)</span>
              <button
                onClick={() => toggleLetter(2, 'T')}
                className={`py-3.5 px-4 rounded-xl text-left transition-all duration-200 cursor-pointer ${
                  currentLetters[2] === 'T'
                    ? 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/10 scale-[1.02]'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-100'
                }`}
              >
                <div className="text-lg">T <span className="text-xs font-medium opacity-85 ml-1">사고형</span></div>
                <div className={`text-[10px] mt-0.5 leading-snug ${currentLetters[2] === 'T' ? 'text-white/80' : 'text-gray-400'}`}>
                  논리 분석적, 구조성 및 원칙
                </div>
              </button>
              <button
                onClick={() => toggleLetter(2, 'F')}
                className={`py-3.5 px-4 rounded-xl text-left transition-all duration-200 cursor-pointer ${
                  currentLetters[2] === 'F'
                    ? 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/10 scale-[1.02]'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-100'
                }`}
              >
                <div className="text-lg">F <span className="text-xs font-medium opacity-85 ml-1">감정형</span></div>
                <div className={`text-[10px] mt-0.5 leading-snug ${currentLetters[2] === 'F' ? 'text-white/80' : 'text-gray-400'}`}>
                  인간 중심적, 감성 및 조화 추구
                </div>
              </button>
            </div>

            {/* J vs P */}
            <div className="flex flex-col gap-2.5 p-3.5 bg-gray-50/55 rounded-2xl border border-gray-100">
              <span className="text-xs font-semibold text-gray-400">생활 기조 (Structure)</span>
              <button
                onClick={() => toggleLetter(3, 'J')}
                className={`py-3.5 px-4 rounded-xl text-left transition-all duration-200 cursor-pointer ${
                  currentLetters[3] === 'J'
                    ? 'bg-amber-600 text-white font-bold shadow-md shadow-amber-600/10 scale-[1.02]'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-100'
                }`}
              >
                <div className="text-lg">J <span className="text-xs font-medium opacity-85 ml-1">계획성</span></div>
                <div className={`text-[10px] mt-0.5 leading-snug ${currentLetters[3] === 'J' ? 'text-white/80' : 'text-gray-400'}`}>
                  체계적인 계획, 정리정돈 및 기한
                </div>
              </button>
              <button
                onClick={() => toggleLetter(3, 'P')}
                className={`py-3.5 px-4 rounded-xl text-left transition-all duration-200 cursor-pointer ${
                  currentLetters[3] === 'P'
                    ? 'bg-amber-600 text-white font-bold shadow-md shadow-amber-600/10 scale-[1.02]'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-100'
                }`}
              >
                <div className="text-lg">P <span className="text-xs font-medium opacity-85 ml-1">자율성</span></div>
                <div className={`text-[10px] mt-0.5 leading-snug ${currentLetters[3] === 'P' ? 'text-white/80' : 'text-gray-400'}`}>
                  상황 유연성, 자유분방과 즉흥
                </div>
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5" id="mbti-grid-interface">
            {groups.map((grp, gIdx) => (
              <div key={gIdx} className={`p-4 rounded-2xl border ${grp.color} flex flex-col gap-3`}>
                <h3 className="text-xs font-bold tracking-tight uppercase flex items-center justify-between">
                  <span>{grp.title}</span>
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {grp.types.map((type) => {
                    const active = selectedMBTI === type;
                    const prof = MBTI_PROFILES[type];
                    return (
                      <button
                        key={type}
                        onClick={() => onChange(type)}
                        className={`p-3.5 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between h-24 hover:shadow-xs cursor-pointer ${
                          active
                            ? grp.activeColor + ' scale-[1.03] shadow-md shadow-black/5'
                            : 'bg-white border-gray-100 hover:bg-gray-50 text-gray-800'
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span className="font-extrabold text-base tracking-tight">{type}</span>
                          {active && (
                            <span className="w-4 h-4 bg-gray-900 text-white rounded-full flex items-center justify-center">
                              <Check className="w-2.5 h-2.5" />
                            </span>
                          )}
                        </div>
                        <div className="mt-1">
                          <p className={`text-[10px] font-bold truncate leading-none ${active ? 'text-gray-800' : 'text-gray-500'}`}>
                            {prof.nickname}
                          </p>
                          <p className={`text-[9px] mt-1 line-clamp-2 leading-tight ${active ? 'text-gray-600' : 'text-gray-400'}`}>
                            {prof.englishNickname}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Helper current state view */}
      <div className="mt-6 p-4 bg-gray-50/50 rounded-2xl border border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-extrabold text-lg shadow-xs">
            {selectedMBTI}
          </div>
          <div>
            <h4 className="text-sm font-bold text-gray-900">
              현재 선택: <span className="text-indigo-600">{selectedMBTI}</span> - {MBTI_PROFILES[selectedMBTI].nickname}
            </h4>
            <p className="text-xs text-gray-500 line-clamp-1">{MBTI_PROFILES[selectedMBTI].description}</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {currentLetters.map((l, i) => (
            <span
              key={i}
              className={`px-2 py-1 rounded-md text-xs font-mono font-bold ${
                i === 0 ? 'bg-indigo-50 text-indigo-700' :
                i === 1 ? 'bg-violet-50 text-violet-700' :
                i === 2 ? 'bg-emerald-50 text-emerald-700' :
                'bg-amber-50 text-amber-700'
              }`}
            >
              {l}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
