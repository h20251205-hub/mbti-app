import { InterestField, MBTIType, CareerRecommendation } from '../types';

interface RawCareerDefinition {
  title: string;
  field: InterestField;
  idealTypes: MBTIType[];
  compatibleLetters: {
    energy?: 'E' | 'I';
    information?: 'S' | 'N';
    decision?: 'T' | 'F';
    structure?: 'J' | 'P';
  };
  descriptionTemplate: string; // Dynamic placeholder, e.g., "이 타입의 {nickname} 특장점을 살려..."
  majors: string[];
  salaryRange: string;
  salaryValue: number; // in 10,000 KRW
  satisfaction: number;
  growthPotential: '매우 높음' | '높음' | '보통' | '안정적';
  keySkills: string[];
}

export const CAREER_LIBRARY: RawCareerDefinition[] = [
  // --- IT FIELDS ---
  {
    title: 'AI / 머신러닝 리서처',
    field: 'IT',
    idealTypes: ['INTJ', 'INTP', 'ENTJ', 'ENTP', 'INFJ'],
    compatibleLetters: { information: 'N', decision: 'T' },
    descriptionTemplate: '거대한 데이터를 다각도로 파해치고 고난도의 인공지능 알고리즘 모델을 설계하는 역할입니다. {nickname}({type}) 특유의 탁월한 학구적 깊이와 논리 분석적 무기가 빛을 발하며 복잡한 매커니즘을 해결하는 성과를 안겨다 줍니다.',
    majors: ['인공지능학과', '컴퓨터공학과', '데이터사이언스학과', '수학과'],
    salaryRange: '평균 6,800만 원 (상위 10% 9,500만 원 이상)',
    salaryValue: 6800,
    satisfaction: 92,
    growthPotential: '매우 높음',
    keySkills: ['Python', 'Deep Learning Frameworks', '통계 모델링', '논문 해독력']
  },
  {
    title: '클라우드 솔루션 아키텍트',
    field: 'IT',
    idealTypes: ['INTJ', 'ISTJ', 'ENTJ', 'ESTJ', 'ISTP'],
    compatibleLetters: { decision: 'T', structure: 'J' },
    descriptionTemplate: '기업의 방대한 시스템 환경을 확장성 있고 안전한 퍼블릭 클라우드 설계도로 구축하는 전문가입니다. 체계성과 안정성을 우선하는 {nickname}의 성향상 구조적 설계의 완성도를 극한으로 높여 장애를 차단할 수 있습니다.',
    majors: ['컴퓨터공학부', '정보보호학과', '시스템소프트웨어공학'],
    salaryRange: '평균 6,200만 원 (상위 10% 8,800만 원)',
    salaryValue: 6200,
    satisfaction: 88,
    growthPotential: '매우 높음',
    keySkills: ['AWS/GCP/Azure', '네트워크 보안', 'Kubernetes', '시스템 인프라']
  },
  {
    title: 'IT 기술 서비스 기획자 (PM/PO)',
    field: 'IT',
    idealTypes: ['ENTJ', 'ENFJ', 'ESTJ', 'ESFJ', 'ENTP', 'ENFP'],
    compatibleLetters: { energy: 'E', structure: 'J' },
    descriptionTemplate: '비즈니스 목표, 개발자, 디자이너의 가교가 되어 뛰어난 사용자 경험의 소프트웨어 프로덕트를 출시하고 시장 반응을 이끄는 지휘관입니다. {nickname}의 다정한 소통 능력과 조직적 조율력이 중심점이 됩니다.',
    majors: ['경영학부', '정보기술경영(ITM)', '산업공학과'],
    salaryRange: '평균 5,600만 원 (상위 10% 8,000만 원)',
    salaryValue: 5600,
    satisfaction: 85,
    growthPotential: '매우 높음',
    keySkills: ['요구사항 정의서 작성', 'Agile/Scrum', '사용자 여정 분석', '소통과 갈등 조율']
  },
  {
    title: 'UI/UX 인터랙션 디자이너',
    field: 'IT',
    idealTypes: ['INFP', 'ISFP', 'ENFP', 'INFJ', 'ESTP'],
    compatibleLetters: { information: 'N', decision: 'F' },
    descriptionTemplate: '단순한 심미성을 넘어 사용자의 행동 유도와 편리성을 직관적인 화면 설계와 인터랙션 모션으로 표현하는 전문가입니다. 정서적 깊이와 심미안이 탁월한 {nickname}의 세심한 눈길이 가장 완벽한 사용자 만족을 만듭니다.',
    majors: ['시각디자인학과', '미디어아키텍처', '인간컴퓨터상호작용(HCI)'],
    salaryRange: '평균 4,800만 원 (상위 10% 7,200만 원)',
    salaryValue: 4800,
    satisfaction: 84,
    growthPotential: '높음',
    keySkills: ['Figma', 'UI 프로토타이핑', '사용성 테스트', '인터랙션 모션 웹']
  },

  // --- ART FIELDS ---
  {
    title: '크리에이티브 디렉터',
    field: 'Art',
    idealTypes: ['ENFP', 'ENFJ', 'ENTP', 'INFJ', 'ENTJ'],
    compatibleLetters: { energy: 'E', information: 'N' },
    descriptionTemplate: '브랜드 및 캠페인의 시각적 정체성, 메인 개념, 감성을 총괄 진두지휘하는 아티클 리더입니다. 무수한 독창적 영감과 사람의 마음을 훔치는 탁월한 감각을 지닌 {nickname}({type}) 유형에게 꿈의 무대라 불릴 만큼 최적의 성취를 제공합니다.',
    majors: ['멀티미디어디자인', '광고홍보학과', '예술경영학과'],
    salaryRange: '평균 6,500만 원 (상위 10% 9,800만 원 이상)',
    salaryValue: 6500,
    satisfaction: 90,
    growthPotential: '높음',
    keySkills: ['비주얼 스토리텔링', '트렌드 센싱', '프로젝트 브랜딩', '광고 총괄 조율']
  },
  {
    title: '컨셉 아티스트 및 게임 일러스트레이터',
    field: 'Art',
    idealTypes: ['ISFP', 'INFP', 'ISTP', 'INTP', 'ISFJ'],
    compatibleLetters: { energy: 'I', structure: 'P' },
    descriptionTemplate: '영화나 게임의 가상 세계관에 등장하는 독창적이고 풍부한 캐릭터, 비경, 메커니즘을 시각 예술로 창작해내는 화가입니다. 고독한 예술적 통찰과 디테일에 뛰어난 {nickname}의 집중도가 고혹적인 몰입감을 직조해냅니다.',
    majors: ['게임그래픽 디자인학과', '서양화과', '애니메이션학부'],
    salaryRange: '평균 4,400만 원 (상위 10% 7,000만 원)',
    salaryValue: 4400,
    satisfaction: 86,
    growthPotential: '보통',
    keySkills: ['Photoshop/Clip Studio', '인체 드로잉', '질감 표현', '디지털 라이팅 일러스트']
  },
  {
    title: '모션 및 3D 그래픽 아티스트',
    field: 'Art',
    idealTypes: ['ISTP', 'ISFP', 'ESTP', 'ESFP', 'INTP'],
    compatibleLetters: { structure: 'P' },
    descriptionTemplate: '3D 가상 물체에 물리학을 입히고 역동적인 시간순 모션을 제작하는 디지털 기술 예술가입니다. 장비와 도구를 주무르는데 유연한 기질이 뛰어난 {nickname}의 손길에서 비현실 세계가 생생한 현실로 다시 깨어납니다.',
    majors: ['영상디자인학과', '컴퓨터그래픽스', '디지털미디어학과'],
    salaryRange: '평균 4,700만 원 (상위 10% 7,300만 원)',
    salaryValue: 4700,
    satisfaction: 83,
    growthPotential: '높음',
    keySkills: ['Blender / Cinema4D', 'After Effects', '3D 리깅', '질감 시뮬레이션']
  },
  {
    title: '디지털 전시 테크니컬 미디어 아티스트',
    field: 'Art',
    idealTypes: ['INFJ', 'INFP', 'ENFP', 'INTP', 'ISTP'],
    compatibleLetters: { information: 'N' },
    descriptionTemplate: '미디어아트 테크놀로지, 인터랙티브 센서와 프로젝션 맵핑공간을 이용하여 관람객과 호흡하는 심도 깊은 현대 미술을 구현합니다. 심오한 철학적 상상과 기술적 융합을 아우르는 {nickname}의 예술적 혼이 빛을 발합니다.',
    majors: ['예술공학학과', '조형예술과', '융합콘텐츠학과'],
    salaryRange: '평균 5,100만 원 (상위 10% 8,000만 원)',
    salaryValue: 5100,
    satisfaction: 89,
    growthPotential: '높음',
    keySkills: ['TouchDesigner / Unity', '아두이노 공간 센서', '미디어 디자인 설계', '공간 음향 연출']
  },

  // --- BUSINESS FIELDS ---
  {
    title: '혁신 사업 파운더 / 스타트업 대표(CEO)',
    field: 'Business',
    idealTypes: ['ENTJ', 'ENTP', 'ESTP', 'ENFJ', 'INTJ'],
    compatibleLetters: { energy: 'E', decision: 'T' },
    descriptionTemplate: '시장의 파괴적 비즈니스 기회를 포착하여 가치를 지닌 법인을 발굴해내고 자금을 유치하여 세상을 이끄는 대담한 수완가입니다. {nickname} 유형의 마르지 않는 목표 추구와 난관 돌파 승부수가 가장 찬란한 유니콘 신화를 장식합니다.',
    majors: ['벤처스타트업경영학과', '글로벌영업학', 'MBA'],
    salaryRange: '평균 7,500만 원 (성공적인 출구전략 시 기업 가치 수십억 원)',
    salaryValue: 7500,
    satisfaction: 91,
    growthPotential: '매우 높음',
    keySkills: ['IR 투자 유치 피칭', '비즈니스 모델 빌딩', '팀 빌딩', '리스크 감수 결단력']
  },
  {
    title: '디지털 마케팅 데이터 그로스 해커',
    field: 'Business',
    idealTypes: ['ENTP', 'INTP', 'ESTP', 'INTJ', 'ENFP'],
    compatibleLetters: { decision: 'T', structure: 'P' },
    descriptionTemplate: '마ке팅 광고 분석 로그, 코호트 리텐션 지표 데이터를 샅샅이 파고들어 기업 성장의 치트키 경로를 개척해내는 실리 마케터입니다. {nickname}의 지적 유연성과 창의적인 실험 정신이 지루함 없는 성과 폭발을 선도합니다.',
    majors: ['마케팅학과', 'e-비즈니스학', '응용통계학과'],
    salaryRange: '평균 5,300만 원 (상위 10% 7,800만 원)',
    salaryValue: 5300,
    satisfaction: 84,
    growthPotential: '높음',
    keySkills: ['Google Analytics', 'SQL 데이터 쿼리', 'A/B 테스트 기획', '소셜 퍼포먼스 광고']
  },
  {
    title: '재무 분석 및 투자 리스크 평가 컨설턴트',
    field: 'Business',
    idealTypes: ['ISTJ', 'ESTJ', 'INTJ', 'ISFJ', 'ESTP'],
    compatibleLetters: { decision: 'T', structure: 'J' },
    descriptionTemplate: '투자의 복잡한 위험 요인, 재무제표 흐름과 감사를 수행하여 한 치의 실책도 용납하지 않는 최고 등급의 수호 신용자입니다. 원칙 준수와 자산 분석에 오차가 없게 통제하는 {nickname}의 극치에 달한 정밀함이 빛을 발합니다.',
    majors: ['회계세무학과', '금융공학과', '경제학과'],
    salaryRange: '평균 6,100만 원 (상위 10% 9,000만 원)',
    salaryValue: 6100,
    satisfaction: 81,
    growthPotential: '안정적',
    keySkills: ['재무 구조 모델링', '감사 조서 분석', '컴플라이언스 준수', 'Excel 고급 매크로']
  },
  {
    title: '인사 조직문화 기획 전문가 (HRD/HRM)',
    field: 'Business',
    idealTypes: ['ENFJ', 'INFJ', 'ESFJ', 'ENFP', 'ESTJ'],
    compatibleLetters: { energy: 'E', decision: 'F' },
    descriptionTemplate: '임직원의 커리어 경로 교육(HRD)과 심리적 지지를 주도하고 최고의 몰입을 낳는 건강한 사내 제도를 다듬습니다. {nickname}의 다정다감하고 공정한 화합 능력이 구성원들의 애사심을 고취시키고 신입 인재를 올바르게 영입하는 등대의 열쇠를 쥡니다.',
    majors: ['교육공학과', '경영학 인적자원개발론', '심리학과'],
    salaryRange: '평균 5,000만 원 (상위 10% 7,400만 원)',
    salaryValue: 5000,
    satisfaction: 87,
    growthPotential: '안정적',
    keySkills: ['인재 선발 인터뷰 기법', '사내 조직문화 컨설팅', '직무 평가 지표 설계', '인사 평가 관리']
  },

  // --- EDUCATION FIELDS ---
  {
    title: '진로 설계 라이프 코칭 전문가 및 상담사',
    field: 'Education',
    idealTypes: ['INFJ', 'INFP', 'ENFJ', 'ENFP', 'ISFJ', 'ESFJ'],
    compatibleLetters: { information: 'N', decision: 'F' },
    descriptionTemplate: '방황하거나 성장의 벽에 부딪힌 내담자들의 심성, 검사 데이터를 읽어내어 따사롭게 맞춤형 인생 해법을 조력하는 상담 전문가입니다. 타인의 숨은 원동력을 이끌어내는 정서적 깊이가 천부적인 {nickname}의 따뜻한 치유가 필요합니다.',
    majors: ['상담심리학과', '아동청소년상담학', '교육학'],
    salaryRange: '평균 4,120만 원 (전문 개인 코칭 센터 확장 시 기대 수익 높음)',
    salaryValue: 4120,
    satisfaction: 94,
    growthPotential: '높음',
    keySkills: ['심리 진단 테스팅(MBTI/MMPI)', '경청과 비언어적 공감', '갈등 중재 기법', '치유 라이팅 프로그램']
  },
  {
    title: '에듀테크 교육 콘텐츠 설계 전문가',
    field: 'Education',
    idealTypes: ['INFP', 'ENFP', 'INTP', 'ENFJ', 'ENTP'],
    compatibleLetters: { information: 'N', structure: 'P' },
    descriptionTemplate: '기존의 딱딱하고 주입식이던 수업 방식에서 탈피하여, VR/AR 학습 앱, 인공지능 기반 자기주도형 학습 설계 등 재미나며 교육적 효과가 결합된 교육 지형을 기획합니다. 기발한 다차원 통찰 능력을 갖춘 {nickname}의 열정이 가득 작용합니다.',
    majors: ['교육공학과', '아동학', '멀티미디어 교육학'],
    salaryRange: '평균 4,800만 원 (상위 10% 7,000만 원)',
    salaryValue: 4800,
    satisfaction: 86,
    growthPotential: '매우 높음',
    keySkills: ['교육 커리큘럼 아키텍쳐', '디지털 러닝 게이미피케이션', 'LMS 교수설계', '메타버스 학습 공간']
  },
  {
    title: '대학교수 및 인문학 수석 연구원',
    field: 'Education',
    idealTypes: ['INTJ', 'INTP', 'ENTJ', 'ISTJ', 'INFJ'],
    compatibleLetters: { information: 'N', decision: 'T' },
    descriptionTemplate: '인류 문명이 축적해 둔 사유의 발자취와 핵심 이론을 고고히 깊게 파고들어 학계를 인도하고 차세대 지식 엘리트들을 엄격히 학문적으로 단련시킵니다. {nickname} 특유의 고고하고 고독한 집요함이 독보적인 논문 실적으로 이어져 존경을 모읍니다.',
    majors: ['사학/인문학 석·박사 과정', '철학과', '비교문학부'],
    salaryRange: '평균 7,200만 원 (상위 10% 주요 대학 임용 시 1억 원 이상)',
    salaryValue: 7200,
    satisfaction: 91,
    growthPotential: '보통',
    keySkills: ['학술 연구 논문 등재', '질적/양적 방법론 연구', '대중 시그니처 강연', '학계 네트워킹']
  },
  {
    title: '사회적 경제 및 평생교육 활성화 디자이너',
    field: 'Education',
    idealTypes: ['ENFP', 'ENFJ', 'ESFJ', 'INFJ', 'ISFP'],
    compatibleLetters: { energy: 'E', decision: 'F' },
    descriptionTemplate: '소외계층, 지역 사회 노장년층의 평생 자기계발 권리를 되찾기 위해 매혹적인 공익 교육 프로젝트나 커뮤니티 공간을 형성합니다. {nickname}의 포용적 에너지는 소외 받던 많은 사람들을 사회적 유대로 단단히 융합시킵니다.',
    majors: ['평생교육학', '사회복지학', '공공정책학과'],
    salaryRange: '평균 4,300만 원 (NGO 및 공공 재단 안착형)',
    salaryValue: 4300,
    satisfaction: 88,
    growthPotential: '보통',
    keySkills: ['정부 바우처 사업 서류 기안', '시민참여 네트워크 관리', '소셜 임팩트 평가', '특강 연사 섭외']
  },

  // --- SCIENCE FIELDS ---
  {
    title: '바이오생명공학 연구원 / 유전자 디자이너',
    field: 'Science',
    idealTypes: ['INTJ', 'INTP', 'ISTJ', 'INFJ', 'ENTJ'],
    compatibleLetters: { information: 'N', decision: 'T' },
    descriptionTemplate: '메신저 리보핵산(mRNA), 바이오 신약, 크리스퍼 유전자 가위 공학을 세밀하게 응용 개발하고 신약 후보물질의 단백질 구조를 고차 분석합니다. 정밀함과 분석력을 생명으로 하는 {nickname}의 연구 끈기가 무서운 인류 구원의 신약을 탄생시킵니다.',
    majors: ['생명공학과', '바이오메디컬공학', '화학과'],
    salaryRange: '평균 6,400만 원 (상위 10% 9,200만 원 대기업 바이오 소장)',
    salaryValue: 6400,
    satisfaction: 89,
    growthPotential: '매우 높음',
    keySkills: ['CRISPR 유전자 가위 툴', '세포 배양', '단백질 입체 모델링', '식약처 임상 표준 실무']
  },
  {
    title: '친환경 탈탄소 신소재 및 미래에너지 연구원',
    field: 'Science',
    idealTypes: ['INTJ', 'INTP', 'ENTJ', 'ENTP', 'ENFP'],
    compatibleLetters: { information: 'N' },
    descriptionTemplate: '수소 전지 핵심 효율 증폭, 기후 위기 극복 탄소 포집 신물질, 가볍고 안전한 전고체 전지 혁신 포뮬러를 탄생시킵니다. 거시적 미래 가치를 읽어내고 기발한 해결책의 기틀을 기안하는 {nickname}의 선구자 안목이 전 인류의 지구적 수명을 늘립니다.',
    majors: ['신소재공학과', '화학공학과', '에너지자원공학'],
    salaryRange: '평균 5,900만 원 (상위 10% 8,500만 원)',
    salaryValue: 5900,
    satisfaction: 87,
    growthPotential: '매우 높음',
    keySkills: ['재료 거동 해석(FEM)', '전기화학 임피던스 시험', '그린 뉴딜 정책 이해', '공정 스케일업 파워']
  },
  {
    title: '우주항공 지상 제어 엔지니어 및 관제사',
    field: 'Science',
    idealTypes: ['ISTJ', 'ESTJ', 'ISTP', 'ESTP', 'INTJ'],
    compatibleLetters: { decision: 'T', structure: 'J' },
    descriptionTemplate: '로켓 위성의 대기권 궤도를 한 치의 수학적 실수도 없이 시뮬레이션하고 위성 결함 모니터링 시스템의 데이터를 지켜냅니다. 긴박함 속에서도 소수점 셋째 자리까지 엄격히 통제하여 사고를 예방하는 {nickname}의 신뢰감 높음이 압권입니다.',
    majors: ['우주항공공학과', '기계공학전공', '제어계측공학'],
    salaryRange: '평균 6,700만 원 (항공우주국 또는 대기업 유관 실무)',
    salaryValue: 6700,
    satisfaction: 91,
    growthPotential: '높음',
    keySkills: ['MATLAB/Simulink', '위생 원격 센싱 데이터', '다이내믹스 동역학 해석', '긴급 대응 위기 상황 프로토콜']
  },
  {
    title: '로보틱스 자율주행 모빌리티 제어 계측 엔지니어',
    field: 'Science',
    idealTypes: ['ISTP', 'INTP', 'INTJ', 'ESTP', 'ISTJ'],
    compatibleLetters: { structure: 'P' },
    descriptionTemplate: '자율주행 차량, 휴머노이드 로봇이 주변 지형지물을 정확하게 인지하도록 LiDAR 슬램(SLAM) 펌웨어를 조절하고 서보 모터 주행 피드백 제어 기기 값을 튜닝합니다. 하드웨어와 기계적 로직의 밀집도가 높은 업무 환경에 수재 같은 {nickname}이 제격입니다.',
    majors: ['로봇공학과', '메카트로닉스', '제어계측융합공학'],
    salaryRange: '평균 5,800만 원 (상위 10% 8,300만 원)',
    salaryValue: 5800,
    satisfaction: 85,
    growthPotential: '매우 높음',
    keySkills: ['C/C++', 'ROS(Robot Operating System)', 'Slam 알고리즘', '임베디드 회로 튜닝']
  },

  // --- MEDICAL FIELDS ---
  {
    title: '정밀의학 영상 임상의학 원장 / 메디컬 연구소장',
    field: 'Medical',
    idealTypes: ['INTJ', 'INTP', 'ISTJ', 'ESTJ', 'INFJ'],
    compatibleLetters: { decision: 'T', structure: 'J' },
    descriptionTemplate: 'MRI와 CT 등 첨단 스마트 의료 장비를 활용해 잠복해 있는 암세포 및 뇌 혈류 이상을 찾아내거나, 인공지능 신약 스크리닝 영상 소견을 종합해 가장 정확한 타겟 치료법을 선언합니다. 완벽주의와 성찰력이 가득한 {nickname}에게 최고의 신뢰로 수놓인 존경을 드립니다.',
    majors: ['의과대학 졸업 (의사 면허 및 전문의 자격 필수)', '융합의공학과'],
    salaryRange: '평균 1억 6,000만 원 이상 (전문직 최고 연봉 군)',
    salaryValue: 16000,
    satisfaction: 93,
    growthPotential: '안정적',
    keySkills: ['의료 분석 진단 소견 조율', 'PACS 영상 해독', '기초 종양 면역학 이론', '정밀 맞춤형 제약 설계']
  },
  {
    title: '정신건강의학과 전문의 및 정신분석 클리닉 원장',
    field: 'Medical',
    idealTypes: ['INFJ', 'INFP', 'ENFJ', 'ENFP', 'ISFJ'],
    compatibleLetters: { information: 'N', decision: 'F' },
    descriptionTemplate: '현대 사회에서 상실과 아픔을 겪는 내원자들의 내면적 심연의 무의식을 깊숙하게 통찰하며 치료하고, 약물 처방과 언어 치료의 수려한 명안을 내립니다. {nickname}만의 헤아릴 길 없는 영성과 수재 같은 위로가 심금과 신경증적 고통을 안전하게 치유해냅니다.',
    majors: ['의과대학 전문의 과정 수료', '임상심리학 전공'],
    salaryRange: '평균 1억 4,000만 원 이상',
    salaryValue: 14000,
    satisfaction: 95,
    growthPotential: '매우 높음',
    keySkills: ['정신역동 분석 치료', '약리학 처방 프로토콜', '상담 및 공감 어조 설계', '신경 검사 데이터 해석']
  },
  {
    title: '인공지능 스마트 헬스케어 웨어러블 기기 연구원',
    field: 'Medical',
    idealTypes: ['INTJ', 'INTP', 'ENTJ', 'ISTP', 'ESTP'],
    compatibleLetters: { decision: 'T' },
    descriptionTemplate: '만성 질환자의 심박수, 생체 전기 신호를 24시간 자가 진단하여 심정지 조기 경보를 내리는 스마트 디바이스를 기획하고 임상 바이오 센서 정확도를 높입니다. 첨단 모빌리티 메디컬 기술을 조율하는 데 있어 {nickname}의 분석 지능이 빛을 비춰줍니다.',
    majors: ['바이오의공학부', '전자정보공학과', '예방의학학과'],
    salaryRange: '평균 5,700만 원 (상위 10% 8,200만 원)',
    salaryValue: 5700,
    satisfaction: 86,
    growthPotential: '매우 높음',
    keySkills: ['생체 전기 임프린팅 가이드', '디바이스 펌웨어 분석', '식약처 의료 인가 프로세스', '인체 안전 컴플라이언스']
  },
  {
    title: '의료 빅데이터 분석 기획자 및 유전체 데이터 애널리스트',
    field: 'Medical',
    idealTypes: ['INTJ', 'ISTJ', 'ENTJ', 'INTP', 'ESTJ'],
    compatibleLetters: { structure: 'J' },
    descriptionTemplate: '개별 정밀 건강 진단 데이터를 클라우드로 수집하여 건강 상태의 궤적을 예측 모델화하는 실체적 분석 설계사입니다. 숫자 이면에 담긴 사람 생명의 영고성쇠 역사를 읽어내는 위엄 있고 정교한 {nickname}에게 아주 만족도 깊은 보람을 선사합니다.',
    majors: ['의공학부 보건의료정보학', '데이터사이언스 대학원', '보건통계학과'],
    salaryRange: '평균 6,000만 원 (상위 10% 8,500만 원)',
    salaryValue: 6000,
    satisfaction: 88,
    growthPotential: '매우 높음',
    keySkills: ['R/Python 생물 통계', 'EMR 의료정보 보호 가이드', '코호트 분석', '유전학 분석 도구']
  }
];

/**
 * Intelligent matchmaking algorithm that scores how well a given MBTI
 * aligns with every career definition, then extracts the top 2 matching careers
 * and customizes the description.
 */
export function getRecommendedCareers(mbti: MBTIType, field: InterestField, nickname: string): CareerRecommendation[] {
  // Filter careers in the selected field
  const fieldCareers = CAREER_LIBRARY.filter(c => c.field === field);

  const scoredCareers = fieldCareers.map(career => {
    let score = 0;

    // 1. Direct match with idealTypes
    if (career.idealTypes.includes(mbti)) {
      score += 150;
    }

    // 2. Direct letter matchups
    const targetLetters = mbti.split(''); // e.g. ['I', 'N', 'F', 'J']
    const pref = career.compatibleLetters;

    // Compare each dimensions
    if (pref.energy && pref.energy === targetLetters[0]) score += 40;
    if (pref.information && pref.information === targetLetters[1]) score += 50; // Sensing vs Intuition is vital for intellectual compatibility
    if (pref.decision && pref.decision === targetLetters[2]) score += 45; // Thinking vs Feeling is core for value matching
    if (pref.structure && pref.structure === targetLetters[3]) score += 30; // judging vs perceiving for style matching

    // 3. Small random factor for natural-looking tie breakers, but stable based on seed string to keep it deterministic for same inputs
    const seed = (mbti.charCodeAt(0) + career.title.charCodeAt(0)) % 10;
    score += seed;

    return {
      career,
      score
    };
  });

  // Sort by score descending
  scoredCareers.sort((a, b) => b.score - a.score);

  // Return the top 2 careers resolved into CareerRecommendation objects
  return scoredCareers.slice(0, 2).map(({ career }) => {
    // Dynamically insert user MBTI information into the template for deep personalization!
    let description = career.descriptionTemplate
      .replace('{nickname}', nickname)
      .replace('{type}', mbti);

    return {
      title: career.title,
      description,
      majors: career.majors,
      salaryRange: career.salaryRange,
      salaryValue: career.salaryValue,
      satisfaction: career.satisfaction,
      growthPotential: career.growthPotential,
      keySkills: career.keySkills
    };
  });
}
