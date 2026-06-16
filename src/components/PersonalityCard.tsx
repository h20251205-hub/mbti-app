import React from 'react';
import { MBTIType } from '../types';
import { MBTI_PROFILES } from '../data/mbtiData';
import { Award, ShieldAlert, HeartHandshake, Info } from 'lucide-react';
import { motion } from 'motion/react';

interface PersonalityCardProps {
  mbti: MBTIType;
}

export default function PersonalityCard({ mbti }: PersonalityCardProps) {
  const profile = MBTI_PROFILES[mbti];

  // Colors based on badgeColor mapping
  const colorMap: Record<string, { bg: string, text: string, border: string, accent: string, progress: string }> = {
    indigo: {
      bg: 'bg-indigo-50/50',
      text: 'text-indigo-900',
      border: 'border-indigo-100',
      accent: 'bg-indigo-600',
      progress: 'bg-indigo-500'
    },
    violet: {
      bg: 'bg-violet-50/50',
      text: 'text-violet-900',
      border: 'border-violet-100',
      accent: 'bg-violet-600',
      progress: 'bg-violet-500'
    },
    purple: {
      bg: 'bg-purple-50/50',
      text: 'text-purple-900',
      border: 'border-purple-100',
      accent: 'bg-purple-600',
      progress: 'bg-purple-500'
    },
    fuchsia: {
      bg: 'bg-fuchsia-50/50',
      text: 'text-fuchsia-900',
      border: 'border-fuchsia-100',
      accent: 'bg-fuchsia-600',
      progress: 'bg-fuchsia-500'
    },
    emerald: {
      bg: 'bg-emerald-50/50',
      text: 'text-emerald-900',
      border: 'border-emerald-100',
      accent: 'bg-emerald-600',
      progress: 'bg-emerald-500'
    },
    teal: {
      bg: 'bg-teal-50/50',
      text: 'text-teal-900',
      border: 'border-teal-100',
      accent: 'bg-teal-600',
      progress: 'bg-teal-500'
    },
    cyan: {
      bg: 'bg-cyan-50/50',
      text: 'text-cyan-900',
      border: 'border-cyan-100',
      accent: 'bg-cyan-600',
      progress: 'bg-cyan-500'
    },
    green: {
      bg: 'bg-green-50/50',
      text: 'text-green-900',
      border: 'border-green-100',
      accent: 'bg-green-600',
      progress: 'bg-green-500'
    },
    blue: {
      bg: 'bg-blue-50/50',
      text: 'text-blue-900',
      border: 'border-blue-100',
      accent: 'bg-blue-600',
      progress: 'bg-blue-500'
    },
    sky: {
      bg: 'bg-sky-50/50',
      text: 'text-sky-900',
      border: 'border-sky-100',
      accent: 'bg-sky-600',
      progress: 'bg-sky-500'
    },
    amber: {
      bg: 'bg-amber-50/50',
      text: 'text-amber-900',
      border: 'border-amber-100',
      accent: 'bg-amber-600',
      progress: 'bg-amber-500'
    },
    orange: {
      bg: 'bg-orange-50/50',
      text: 'text-orange-900',
      border: 'border-orange-100',
      accent: 'bg-orange-600',
      progress: 'bg-orange-500'
    },
    rose: {
      bg: 'bg-rose-50/50',
      text: 'text-rose-900',
      border: 'border-rose-100',
      accent: 'bg-rose-600',
      progress: 'bg-rose-500'
    },
    pink: {
      bg: 'bg-pink-50/50',
      text: 'text-pink-900',
      border: 'border-pink-100',
      accent: 'bg-pink-600',
      progress: 'bg-pink-500'
    },
    red: {
      bg: 'bg-red-50/50',
      text: 'text-red-900',
      border: 'border-red-100',
      accent: 'bg-red-600',
      progress: 'bg-red-500'
    },
    yellow: {
      bg: 'bg-yellow-50/50',
      text: 'text-yellow-900',
      border: 'border-yellow-100',
      accent: 'bg-yellow-600',
      progress: 'bg-yellow-500'
    }
  };

  const style = colorMap[profile.badgeColor] || colorMap.indigo;

  // Render a comparison bar for the traits (double-sided)
  const renderDoubleBar = (
    label: string,
    leftLabel: string,
    leftType: string,
    rightLabel: string,
    rightType: string,
    rightPercentage: number // 0 to 100
  ) => {
    const leftPercentage = 100 - rightPercentage;
    const isRightDominant = rightPercentage >= 50;

    return (
      <div className="flex flex-col gap-2 bg-gray-50/40 p-4 rounded-xl border border-gray-100">
        <div className="flex justify-between items-center text-xs font-bold text-gray-400">
          <span>{label}</span>
          <span className="font-mono text-[10px] bg-white border border-gray-100 py-0.5 px-2 rounded-md">
            {isRightDominant ? `${rightLabel} (${rightPercentage}%)` : `${leftLabel} (${leftPercentage}%)`} 우세
          </span>
        </div>
        <div className="flex items-center gap-3">
          {/* Left Type Indicator */}
          <span className={`text-sm font-black w-6 text-center ${!isRightDominant ? style.text : 'text-gray-300'}`}>
            {leftType}
          </span>

          {/* Combined Progress Bar */}
          <div className="flex-1 h-3.5 bg-gray-200 rounded-full overflow-hidden relative border border-gray-200">
            {/* Left Dominance Indicator Bar (colored when left is dominant) */}
            <div
              className={`h-full absolute left-0 transition-all duration-500 ${
                !isRightDominant ? style.progress : 'bg-gray-100'
              }`}
              style={{ width: `${leftPercentage}%` }}
            />
            {/* Divider Dot at exact Center */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-white/60 z-10" />
            {/* Right Dominance Indicator Bar (colored when right is dominant) */}
            <div
              className={`h-full absolute right-0 transition-all duration-500 ${
                isRightDominant ? style.progress : 'bg-gray-100'
              }`}
              style={{ width: `${rightPercentage}%` }}
            />
          </div>

          {/* Right Type Indicator */}
          <span className={`text-sm font-black w-6 text-center ${isRightDominant ? style.text : 'text-gray-300'}`}>
            {rightType}
          </span>
        </div>
        <div className="flex justify-between text-[10px] text-gray-500 px-7 font-semibold">
          <span>{leftLabel} {leftPercentage}%</span>
          <span>{rightLabel} {rightPercentage}%</span>
        </div>
      </div>
    );
  };

  return (
    <div className={`w-full border rounded-3xl p-6 sm:p-8 shadow-xs ${style.bg} ${style.border}`} id="mbti-personality-profile">
      {/* Brief info */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-gray-100/60">
        <div className="flex items-center gap-4">
          <div className={`h-16 w-16 text-white rounded-2xl flex items-center justify-center font-black text-3xl tracking-wide shadow-md ${style.accent}`}>
            {profile.type}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-2xl font-black text-gray-900 tracking-tight">{profile.nickname}</h3>
              <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold tracking-widest text-white uppercase ${style.accent}`}>
                {profile.englishNickname}
              </span>
            </div>
            <p className="text-sm text-gray-500 font-semibold mt-1">심층 성격 특성 모듈</p>
          </div>
        </div>

        {/* Dictum card */}
        <div className="max-w-xs bg-white rounded-2xl p-4 border border-gray-100 shadow-xs">
          <span className="text-[10px] font-bold tracking-wider text-gray-400 block mb-1">REPRESENTATIVE MOTTO</span>
          <p className="text-xs text-gray-700 italic font-medium leading-relaxed">
            "{profile.dictum}"
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-5">
        {/* Left Side: Summary text & Metrics bars */}
        <div className="flex flex-col gap-6">
          <div>
            <h4 className="text-sm font-bold text-gray-800 flex items-center gap-1.5 mb-3">
              <Info className="w-4 h-4 text-gray-400" />
              성격 특징 개요
            </h4>
            <p className="text-sm leading-relaxed text-gray-600 bg-white p-5 rounded-2xl border border-gray-100 text-justify">
              {profile.description}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-gray-800 mb-3">성격 성향 지표 분석 (Traits Analyzer)</h4>
            <div className="flex flex-col gap-3 bg-white p-5 rounded-2xl border border-gray-100">
              {/* Energy: I (0) vs E (100) */}
              {renderDoubleBar('정신적 에너지의 방향성', '내향형 (Introversion)', 'I', '외향형 (Extraversion)', 'E', profile.traits.energy)}

              {/* Information: S (0) vs N (100) */}
              {renderDoubleBar('정보의 수집과 인식방식', '감각형 (Sensing)', 'S', '직관형 (Intuition)', 'N', profile.traits.information)}

              {/* Decision: F (0) vs T (100) */}
              {renderDoubleBar('의사 결정과 판단의 중심', '감정형 (Feeling)', 'F', '사고형 (Thinking)', 'T', profile.traits.decision)}

              {/* Structure: P (0) vs J (100) */}
              {renderDoubleBar('행동 기조 및 생활 양식', '자율형 (Sensing/Perceiving)', 'P', '계획형 (Judging)', 'J', profile.traits.structure)}
            </div>
          </div>
        </div>

        {/* Right Side: Strengths, Weaknesses & Career tips */}
        <div className="flex flex-col gap-6">
          {/* Strengths */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-3xs">
            <h4 className="text-sm font-extrabold text-gray-900 flex items-center gap-2 mb-4">
              <div className="p-1.5 rounded-lg bg-emerald-50 text-emerald-600">
                <Award className="w-4 h-4" />
              </div>
              진로에서 극대화될 나의 강점
            </h4>
            <ul className="flex flex-col gap-3">
              {profile.strengths.map((s, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-gray-600 leading-snug">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0" />
                  <span className="font-semibold text-gray-800">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Weaknesses */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-3xs">
            <h4 className="text-sm font-extrabold text-gray-900 flex items-center gap-2 mb-4">
              <div className="p-1.5 rounded-lg bg-red-50 text-red-500">
                <ShieldAlert className="w-4 h-4" />
              </div>
              조심해야 할 약점과 스트레스 요인
            </h4>
            <ul className="flex flex-col gap-3">
              {profile.weaknesses.map((w, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-gray-600 leading-snug">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 flex-shrink-0" />
                  <span className="font-medium text-gray-700">{w}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Advice / Career tips */}
          <div className="bg-slate-900 rounded-2xl p-6 text-white border border-slate-800 shadow-md">
            <h4 className="text-sm font-extrabold text-white flex items-center gap-2 mb-4">
              <div className="p-1.5 rounded-lg bg-indigo-500/20 text-indigo-300">
                <HeartHandshake className="w-4 h-4" />
              </div>
              성공적 커리어를 향한 원 포인트 조언
            </h4>
            <div className="flex flex-col gap-4">
              {profile.tips.map((t, idx) => (
                <div key={idx} className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60 flex gap-3">
                  <span className="text-indigo-400 font-extrabold font-mono text-sm leading-none pt-0.5">0{idx + 1}.</span>
                  <p className="text-xs text-slate-300 leading-relaxed font-medium">
                    {t}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
