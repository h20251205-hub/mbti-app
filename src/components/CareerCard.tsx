import React from 'react';
import { CareerRecommendation } from '../types';
import { GraduationCap, TrendingUp, DollarSign, Award, Target, ThumbsUp } from 'lucide-react';

interface CareerCardProps {
  key?: React.Key | null | undefined;
  career: CareerRecommendation;
  rank: number; // 0 for primary, 1 for secondary
}

export default function CareerCard({ career, rank }: CareerCardProps) {
  // Color configuration based on rank
  const rankTheme = rank === 0
    ? {
        border: 'border-indigo-200 shadow-indigo-100/50 hover:border-indigo-400',
        badge: 'bg-indigo-600 text-white',
        text: 'text-indigo-600',
        bg: 'from-indigo-50/20 to-white',
        borderLeft: 'border-l-4 border-l-indigo-600',
        salaryBar: 'bg-gradient-to-r from-indigo-500 to-indigo-600'
      }
    : {
        border: 'border-violet-200 shadow-violet-100/50 hover:border-violet-400',
        badge: 'bg-violet-600 text-white',
        text: 'text-violet-600',
        bg: 'from-violet-50/20 to-white',
        borderLeft: 'border-l-4 border-l-violet-600',
        salaryBar: 'bg-gradient-to-r from-violet-500 to-violet-600'
      };

  // Get color for growth potential tag
  const getGrowthBadge = (potential: string) => {
    switch (potential) {
      case '매우 높음':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case '높음':
        return 'bg-teal-100 text-teal-800 border-teal-200';
      case '보통':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      default:
        return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  // Max value of salary for rendering relative bar width (e.g. 1.6M is highest)
  const maxSalaryValue = 16000;
  const salaryPercent = Math.min(Math.round((career.salaryValue / maxSalaryValue) * 100), 100);

  return (
    <div
      className={`w-full bg-linear-to-b ${rankTheme.bg} border ${rankTheme.border} ${rankTheme.borderLeft} rounded-3xl p-6 sm:p-8 transition-all duration-300 shadow-md flex flex-col justify-between hover:shadow-lg`}
      id={`career-card-${rank}`}
    >
      <div>
        {/* Card Header & Rank */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className={`px-3 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase ${rankTheme.badge}`}>
            {rank === 0 ? '추천 1순위 (Primary)' : '추천 2순위 (Secondary)'}
          </span>
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-gray-400">성장 가능성:</span>
            <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md border ${getGrowthBadge(career.growthPotential)}`}>
              {career.growthPotential}
            </span>
          </div>
        </div>

        {/* Title */}
        <div className="mb-4">
          <h3 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">{career.title}</h3>
          <p className="text-xs text-gray-400 font-semibold mt-0.5 font-mono">Matched Career Recommendation</p>
        </div>

        {/* Customized Rationale Description */}
        <p className="text-sm text-gray-600 leading-relaxed mb-6 text-justify whitespace-normal bg-white p-4 rounded-2xl border border-gray-100 italic">
          "{career.description}"
        </p>

        {/* Dynamic visual widgets bento layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
          {/* Salary Meter */}
          <div className="bg-white/80 p-4 rounded-2xl border border-gray-105 shadow-3xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2 text-xs font-bold text-gray-400">
                <DollarSign className="w-4 h-4 text-emerald-500" />
                현실적 평균 연봉 정보
              </div>
              <p className="text-sm font-extrabold text-gray-800 leading-tight">
                {career.salaryRange}
              </p>
            </div>

            {/* Micro Salary Bar Chart */}
            <div className="mt-4">
              <span className="text-[10px] font-bold text-gray-400">연봉 스펙트럼 포지션</span>
              <div className="w-full h-2.5 bg-gray-100 rounded-full mt-1.5 overflow-hidden border border-gray-50 relative">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${rankTheme.salaryBar}`}
                  style={{ width: `${salaryPercent}%` }}
                />
              </div>
              <div className="flex justify-between text-[8px] text-gray-400 font-bold mt-1">
                <span>신입 ~3천만</span>
                <span>전문 수석 1.6억+</span>
              </div>
            </div>
          </div>

          {/* Job Satisfaction Gauge */}
          <div className="bg-white/80 p-4 rounded-2xl border border-gray-105 shadow-3xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-gray-400">
                <ThumbsUp className="w-4 h-4 text-amber-500" />
                국내외 재직자 직무 만족도
              </div>
              <span className={`text-base font-extrabold ${rankTheme.text}`}>{career.satisfaction}%</span>
            </div>

            {/* Slider visual rendering */}
            <div className="mt-4">
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-gray-100 h-2 rounded-full overflow-hidden border border-gray-50">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${rankTheme.salaryBar}`}
                    style={{ width: `${career.satisfaction}%` }}
                  />
                </div>
              </div>
              <p className="text-[9px] text-gray-400 font-bold leading-tight mt-2 text-left">
                업무의 자기결정권 및 개인의 내적 자존 지표가 최우수로 분석됩니다.
              </p>
            </div>
          </div>
        </div>

        {/* Academic Majors tags list */}
        <div className="mb-6 bg-white/70 p-4 rounded-2xl border border-gray-100">
          <div className="flex items-center gap-2 mb-3 text-xs font-extrabold text-gray-700">
            <GraduationCap className="w-4 h-4 text-indigo-500" />
            연관 가중치 추천 대학 전공 / 학과
          </div>
          <div className="flex flex-wrap gap-2">
            {career.majors.map((major) => (
              <span
                key={major}
                className="text-xs font-bold text-slate-800 bg-slate-50 border border-slate-200/60 px-3 py-1.5 rounded-xl hover:bg-slate-100 transition-colors duration-150"
              >
                {major}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Key competencies / skills tags */}
      <div className="border-t border-gray-100 pt-5 mt-auto">
        <div className="flex items-center gap-2 mb-3 text-xs font-extrabold text-gray-700">
          <Target className="w-4 h-4 text-rose-500" />
          핵심 진입 필수 지식 및 기술 역량 (Skills)
        </div>
        <div className="flex flex-wrap gap-1.5">
          {career.keySkills.map((skill) => (
            <span
              key={skill}
              className={`text-[10px] font-black px-2.5 py-1 rounded-md border ${
                rank === 0
                  ? 'bg-indigo-50 text-indigo-800 border-indigo-100'
                  : 'bg-violet-50 text-violet-800 border-violet-100'
              }`}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
