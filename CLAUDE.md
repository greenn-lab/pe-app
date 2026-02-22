# 기술사(PE) 답안 작성 도구

## 기술 스택
- React 19 + Vite + TypeScript
- dnd-kit (답안 블록 순서 재배치용)
- Tailwind CSS v4
- ESLint + Prettier

## 프로젝트 구조
src/
├── components/
│   ├── SetupScreen.tsx       # 시작 화면
│   ├── EditorScreen.tsx      # 작성 화면 레이아웃
│   ├── BlockPalette.tsx      # 왼쪽 사이드바 (블록 추가)
│   ├── AnswerCanvas.tsx      # 오른쪽 답안지
│   ├── blocks/
│   │   ├── HeadingBlock.tsx  # 목차 블록
│   │   ├── SubHeadingBlock.tsx # 소목차 블록
│   │   ├── TextBlock.tsx     # 간글 블록
│   │   ├── DiagramBlock.tsx  # 그림 블록 (SVG 에디터)
│   │   └── TableBlock.tsx    # 표 블록
│   └── diagram/
│       ├── DiagramCanvas.tsx # SVG 드로잉 캔버스
│       ├── ShapeItem.tsx     # 개별 도형 컴포넌트
│       └── ShapeToolbar.tsx  # 도형 팔레트
├── types/index.ts
├── constants/blocks.ts
└── hooks/
    ├── useHistory.ts         # undo/redo 상태 관리
    └── useDiagram.ts         # 도형 상태 관리

## 코드 컨벤션
- 컴포넌트: PascalCase, named export
- 훅: camelCase, use 접두사
- 타입: PascalCase, I 접두사 없이
- 상수: UPPER_SNAKE_CASE
- any 타입 사용 금지

## 핵심 도메인 개념
- ExamType: 'exam1' | 'exam2'
- Block: 답안지에 쌓이는 단위. 종류에 따라 내부 구조가 다름
- DiagramShape: 그림 블록 안의 개별 도형
  - 원형
  - 네모
  - 세모
  - 타원
  - 마름모: 플로우차트 조건 표현 용
  - 직선: 선을 표현, 도형간 연결 가능, 시작과 끝 모양을 화살표로 변경 가능
  - 곡선: 직선을 그린 후 마우스로 드래그하여 곡선으로 변환
  - 점섬: 직선과 유사하나 점선으로 표현
  - 텍스트: 아무곳에나 자유롭게 지정해서 입력 가능
- TableData: 표 블록의 셀 데이터, 2~5단까지 가능, 해더 없음, 왼쪽-가운데 정렬만 가능