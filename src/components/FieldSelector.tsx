import React from 'react';
import { InterestField } from '../types';
import { Code, Palette, Briefcase, GraduationCap, Microscope, Stethoscope } from 'lucide-react';

interface FieldSelectorProps {
  selectedField: InterestField;
  onChange: (field: InterestField) => void;
}

interface FieldDefinition {
  id: InterestField;
  title: string;
  englishTitle: string;
  description: string;
  topics: string[];
  colorClass: string; // active state themes
  icon: React.ComponentType<{ className?: string }>;
}

export default function FieldSelector({ selectedField, onChange }: FieldSelectorProps) {
  const fields: FieldDefinition[] = [
    {
      id: 'IT',
      title: '정보기술 (IT)',
      englishTitle: 'Information Technology',
      description: 'AI, 클라우드 아키텍처, 서비스 소프트웨어 빌딩 및 데이터 공학 분야',
      topics: ['AI모델링', '풀스택개발', '클라우드', 'UX디자인'],
      colorClass: 'border-indigo-500 bg-indigo-50/50 text-indigo-950 ring-2 ring-indigo-500/20 shadow-indigo-100',
      icon: Code
    },
    {
      id: 'Art',
      title: '예술 / 문화콘텐츠 (Art)',
      englishTitle: 'Art & Creative Content',
      description: '크리에이티브 아트 디렉션, 일러스트레이터, 3D 영상공학 및 미디어 미학 분야',
      topics: ['브랜드디렉션', '일러스트', '포토샵/3D', '전시기술'],
      colorClass: 'border-fuchsia-500 bg-fuchsia-50/50 text-fuchsia-950 ring-2 ring-fuchsia-500/20 shadow-fuchsia-100',
      icon: Palette
    },
    {
      id: 'Business',
      title: '경영 / 마케팅 (Business)',
      englishTitle: 'Business & Growth',
      description: '혁신 창업가정신, 그로스 데이터분석, 재무제표 감사 및 인적 조직개발 분야',
      topics: ['스타트업', '그로스해킹', '재무회계', '인사총무'],
      colorClass: 'border-amber-500 bg-amber-50/50 text-amber-950 ring-2 ring-amber-500/20 shadow-amber-100',
      icon: Briefcase
    },
    {
      id: 'Education',
      title: '교육 / 인문상담 (Education)',
      englishTitle: 'Education & Coaching',
      description: '진로 기획 심리라이프상담, 인터랙티브 에듀테크 교육학, 대학교수 및 공익혁신 분야',
      topics: ['심리상담', '에듀테크', '학문연구', '사회 혁신'],
      colorClass: 'border-emerald-500 bg-emerald-50/50 text-emerald-950 ring-2 ring-emerald-500/20 shadow-emerald-100',
      icon: GraduationCap
    },
    {
      id: 'Science',
      title: '자연과학 / 공학 (Science)',
      englishTitle: 'Science & Engineering',
      description: '유전자 생명공학, 탈탄소 친환경 전지소재공학, 우주공학과 로보틱스 모빌리티 제어 분야',
      topics: ['생명바이오', '그린에너지', '우주특화', '로봇제어'],
      colorClass: 'border-sky-500 bg-sky-50/50 text-sky-950 ring-2 ring-sky-500/20 shadow-sky-100',
      icon: Microscope
    },
    {
      id: 'Medical',
      title: '의료 / 미래보건 (Medical)',
      englishTitle: 'Medical & Healthcare',
      description: '첨단의학 진단판독 전문의, 심리치료 정신과의사야, 웨어러블 바이오헬스기기 및 헬스기록학 분석',
      topics: ['화상정밀진단', '정신치료', '바이오센서', '헬스빅데이터'],
      colorClass: 'border-rose-500 bg-rose-50/50 text-rose-950 ring-2 ring-rose-500/20 shadow-rose-100',
      icon: Stethoscope
    }
  ];

  return (
    <div className="w-full bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm mt-8" id="field-selector-card">
      <div className="mb-6 pb-4 border-b border-gray-50 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
            <span className="h-6 w-1 bg-indigo-600 rounded-full inline-block"></span>
            관심 분야 선택
          </h2>
          <p className="text-sm text-gray-500 mt-1">추천을 받고자 하는 학문과 커리어 방향을 지정해 주세요.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="field-selectors-grid">
        {fields.map((f) => {
          const isSelected = selectedField === f.id;
          const IconComponent = f.icon;

          return (
            <button
              key={f.id}
              onClick={() => onChange(f.id)}
              className={`p-6 rounded-2xl border text-left transition-all duration-300 transform cursor-pointer h-full flex flex-col justify-between hover:-translate-y-1 hover:shadow-md ${
                isSelected
                  ? f.colorClass + ' scale-[1.01]'
                  : 'bg-white border-gray-100 hover:border-gray-300 text-gray-800'
              }`}
              id={`field-select-btn-${f.id}`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`p-3 rounded-xl transition-all duration-300 ${
                      isSelected
                        ? 'bg-white shadow-xs text-gray-900 scale-110'
                        : 'bg-gray-50 text-gray-400'
                    }`}
                  >
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <span
                    className={`font-mono text-xs font-bold tracking-widest ${
                      isSelected ? 'opacity-100' : 'text-gray-300'
                    }`}
                  >
                    {f.id}
                  </span>
                </div>

                <div className="mb-4">
                  <h3 className="font-extrabold text-base tracking-tight">{f.title}</h3>
                  <p className="text-[10px] text-gray-400 font-medium tracking-tight mt-0.5">{f.englishTitle}</p>
                </div>

                <p className={`text-xs leading-relaxed ${isSelected ? 'text-gray-700' : 'text-gray-500'}`}>
                  {f.description}
                </p>
              </div>

              {/* Topics tags */}
              <div className="flex flex-wrap gap-1.5 mt-5">
                {f.topics.map((t) => (
                  <span
                    key={t}
                    className={`text-[9px] font-bold px-2 py-0.5 rounded-full transition-all duration-300 ${
                      isSelected
                        ? 'bg-white text-gray-800'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    #{t}
                  </span>
                ))}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
