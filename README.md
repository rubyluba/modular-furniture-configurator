# 🪑 Modular Furniture Configurator

> 3D 웹 기반 모듈형 가구 컨피규레이터 - USM Haller와 Bosse 시스템에서 영감을 받아 제작

[![Next.js](https://img.shields.io/badge/Next.js-14.0-black)](https://nextjs.org/)
[![Three.js](https://img.shields.io/badge/Three.js-latest-blue)](https://threejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

## 📖 프로젝트 개요

이 프로젝트는 사용자가 3D 공간에서 모듈형 가구를 직관적으로 배치하고 구성할 수 있는 웹 애플리케이션입니다. USM Haller의 모듈 시스템과 Bosse의 유연한 구성 철학을 결합하여, 드래그 앤 드롭 방식으로 가구를 배치하고 실시간으로 시각화할 수 있습니다.

### ✨ 주요 기능

- 🎮 **3D 인터랙티브 뷰어**: 회전, 줌, 팬 기능
- 🔲 **스마트 그리드 시스템**: 100mm 단위 정밀 배치
- 🎨 **실시간 커스터마이징**: 색상, 크기, 재질 변경
- 💾 **프로젝트 저장/불러오기**: JSON 형식 저장
- 📤 **다양한 내보내기**: 이미지, PDF, 부품 리스트
- 📱 **반응형 디자인**: 모바일/태블릿 지원

## 🏗️ 시스템 아키텍처

### 기술 스택

```
Frontend Layer
├── React 18         # UI 라이브러리
├── Next.js 14       # 풀스택 프레임워크
├── TypeScript 5     # 타입 안정성
└── Tailwind CSS     # 스타일링

3D Graphics Layer
├── Three.js         # 3D 그래픽 엔진
├── React Three Fiber # React 통합
├── Drei             # R3F 헬퍼 라이브러리
└── glTF/GLB         # 3D 모델 포맷

State Management
├── Zustand          # 전역 상태 관리
└── React Context    # 로컬 상태 관리
```

### 프로젝트 구조

```
modular-furniture-configurator/
├── 📁 src/
│   ├── 📁 app/                    # Next.js App Router
│   │   ├── page.tsx               # 메인 페이지
│   │   ├── layout.tsx             # 루트 레이아웃
│   │   └── 📁 configurator/       # 컨피규레이터 페이지
│   │       └── page.tsx
│   │
│   ├── 📁 components/             # React 컴포넌트
│   │   ├── 📁 viewer/             # 3D 뷰어 관련
│   │   │   ├── Scene.tsx          # Three.js 씬 설정
│   │   │   ├── Camera.tsx         # 카메라 컨트롤
│   │   │   ├── Lights.tsx         # 조명 시스템
│   │   │   └── GridFloor.tsx      # 그리드 바닥
│   │   ├── 📁 furniture/          # 가구 모델 관련
│   │   │   ├── FurnitureModel.tsx # 3D 모델 컴포넌트
│   │   │   ├── DraggableItem.tsx  # 드래그 가능 아이템
│   │   │   └── SnapGrid.tsx       # 스냅 그리드 로직
│   │   ├── 📁 ui/                 # UI 컴포넌트
│   │   │   ├── Sidebar.tsx        # 사이드바
│   │   │   ├── Toolbar.tsx        # 도구 모음
│   │   │   ├── ColorPicker.tsx    # 색상 선택기
│   │   │   └── DimensionInput.tsx # 치수 입력
│   │   └── 📁 library/            # 가구 라이브러리
│   │       ├── FurnitureLibrary.tsx
│   │       └── CategoryFilter.tsx
│   │
│   ├── 📁 hooks/                  # 커스텀 훅
│   │   ├── useThree.ts            # Three.js 관련 훅
│   │   ├── useDragDrop.ts         # 드래그 앤 드롭
│   │   └── useSnapToGrid.ts       # 그리드 스냅
│   │
│   ├── 📁 store/                  # Zustand 스토어
│   │   ├── configuratorStore.ts   # 컨피규레이터 상태
│   │   └── furnitureStore.ts      # 가구 데이터 상태
│   │
│   ├── 📁 utils/                  # 유틸리티 함수
│   │   ├── modelLoader.ts         # 3D 모델 로더
│   │   ├── snapGrid.ts            # 그리드 계산
│   │   ├── collision.ts           # 충돌 감지
│   │   └── export.ts              # 내보내기 기능
│   │
│   └── 📁 types/                  # TypeScript 타입
│       ├── furniture.ts           # 가구 관련 타입
│       ├── three.ts               # Three.js 타입
│       └── index.ts               # 공통 타입
│
├── 📁 public/
│   └── 📁 models/                 # 3D 모델 파일
│       ├── 📁 shelves/            # 선반 모델
│       ├── 📁 drawers/            # 서랍 모델
│       ├── 📁 wardrobes/          # 옷장 모델
│       └── 📁 corners/            # 코너 모델
│
├── 📁 docs/                       # 문서
│   ├── ARCHITECTURE.md           # 상세 아키텍처
│   ├── API.md                    # API 문서
│   ├── DEVELOPMENT.md            # 개발 가이드
│   └── 📁 diagrams/              # 다이어그램
│
└── 📁 scripts/                    # 스크립트
    └── convert-models.js         # 모델 변환 스크립트
```

## 🎨 설계 원칙

### 1. 모듈 시스템 설계

#### 표준 규격 체계
```typescript
// 모든 가구는 100mm 그리드 단위를 따름
const GRID_UNIT = 100; // mm

// 표준 너비 옵션
const WIDTH_OPTIONS = [400, 600, 800]; // mm

// 표준 높이 옵션  
const HEIGHT_OPTIONS = [1000, 1100, 2100]; // mm

// 표준 깊이 옵션
const DEPTH_OPTIONS = [400, 600]; // mm
```

#### 컴포넌트 조합 규칙
- 모든 모듈은 100mm 그리드에 정렬
- 인접 모듈 간 자동 연결점 감지
- 구조적 무결성 검증 (최대 적재 하중 계산)

### 2. 3D 렌더링 파이프라인

```mermaid
graph LR
    A[SKP 파일] --> B[GLB 변환]
    B --> C[Draco 압축]
    C --> D[모델 로더]
    D --> E[Scene 추가]
    E --> F[렌더링]
```

#### 최적화 전략
- **LOD (Level of Detail)**: 거리에 따른 디테일 조절
- **인스턴싱**: 동일 모델 반복 사용 시 메모리 절약
- **Frustum Culling**: 화면 밖 객체 렌더링 제외
- **텍스처 아틀라스**: 드로우 콜 최소화

### 3. 상태 관리 아키텍처

```typescript
// Zustand 스토어 구조
interface ConfiguratorStore {
  // 씬 상태
  scene: {
    camera: CameraState;
    grid: GridState;
    lights: LightState[];
  };
  
  // 가구 상태
  furniture: {
    items: FurnitureItem[];
    selected: string | null;
    hovering: string | null;
  };
  
  // 액션
  actions: {
    addFurniture: (item: FurnitureItem) => void;
    removeFurniture: (id: string) => void;
    updateFurniture: (id: string, updates: Partial<FurnitureItem>) => void;
    selectFurniture: (id: string | null) => void;
  };
}
```

## 🔧 핵심 기능 구현

### 드래그 앤 드롭 시스템

```typescript
// 드래그 앤 드롭 로직
const handleDragStart = (item: FurnitureItem) => {
  // 1. 드래그 시작 시 고스트 이미지 생성
  createGhostImage(item);
  
  // 2. 3D 공간에 프리뷰 모델 표시
  showPreviewModel(item);
  
  // 3. 유효한 드롭 영역 하이라이트
  highlightDropZones();
};

const handleDrop = (position: Vector3) => {
  // 1. 그리드에 스냅
  const snappedPos = snapToGrid(position);
  
  // 2. 충돌 검사
  if (!checkCollision(snappedPos)) {
    // 3. 가구 배치
    placeFurniture(snappedPos);
  }
};
```

### 스냅 투 그리드

```typescript
// 그리드 스냅 알고리즘
function snapToGrid(position: Vector3): Vector3 {
  const gridSize = 100; // 100mm 그리드
  
  return new Vector3(
    Math.round(position.x / gridSize) * gridSize,
    Math.round(position.y / gridSize) * gridSize,
    Math.round(position.z / gridSize) * gridSize
  );
}
```

### 충돌 감지

```typescript
// AABB (Axis-Aligned Bounding Box) 충돌 감지
function checkCollision(itemA: BoundingBox, itemB: BoundingBox): boolean {
  return (
    itemA.min.x <= itemB.max.x &&
    itemA.max.x >= itemB.min.x &&
    itemA.min.y <= itemB.max.y &&
    itemA.max.y >= itemB.min.y &&
    itemA.min.z <= itemB.max.z &&
    itemA.max.z >= itemB.min.z
  );
}
```

## 📊 데이터 구조

### 가구 모델 스키마

```typescript
interface FurnitureItem {
  id: string;                    // 고유 식별자
  type: FurnitureType;           // 가구 타입
  model: string;                 // 모델 파일 경로
  position: Vector3;             // 3D 위치
  rotation: Euler;               // 회전값
  dimensions: {
    width: number;               // 너비 (mm)
    height: number;              // 높이 (mm)
    depth: number;               // 깊이 (mm)
  };
  material: {
    color: string;               // 색상 (hex)
    texture?: string;            // 텍스처 경로
    finish: 'matte' | 'glossy';  // 마감 처리
  };
  metadata: {
    name: string;                // 제품명
    sku: string;                 // 제품 코드
    price: number;               // 가격
    weight: number;              // 무게 (kg)
  };
}

enum FurnitureType {
  SHELF = 'shelf',
  DRAWER = 'drawer',
  WARDROBE = 'wardrobe',
  CORNER = 'corner',
  DIVIDER = 'divider'
}
```

### 프로젝트 저장 포맷

```json
{
  "version": "1.0.0",
  "metadata": {
    "created": "2024-01-20T10:00:00Z",
    "modified": "2024-01-20T12:00:00Z",
    "name": "My Living Room Design"
  },
  "scene": {
    "camera": {
      "position": [500, 500, 500],
      "target": [0, 0, 0]
    },
    "grid": {
      "visible": true,
      "size": 100
    }
  },
  "furniture": [
    {
      "id": "shelf-001",
      "type": "shelf",
      "position": [0, 0, 0],
      "rotation": [0, 0, 0],
      "dimensions": {
        "width": 800,
        "height": 2100,
        "depth": 400
      },
      "material": {
        "color": "#FF5733",
        "finish": "matte"
      }
    }
  ]
}
```

## 🚀 설치 및 실행

### 요구사항
- Node.js 18.0 이상
- npm 9.0 이상

### 설치

```bash
# 저장소 클론
git clone https://github.com/rubyluba/modular-furniture-configurator.git
cd modular-furniture-configurator

# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

### 빌드

```bash
# 프로덕션 빌드
npm run build

# 빌드 결과 실행
npm start
```

## 🧪 테스트

```bash
# 단위 테스트
npm test

# E2E 테스트
npm run test:e2e

# 테스트 커버리지
npm run test:coverage
```

## 📈 성능 메트릭

| 메트릭 | 목표 | 현재 |
|--------|------|------|
| 초기 로딩 시간 | < 3s | - |
| FPS (평균) | 60 | - |
| 메모리 사용량 | < 200MB | - |
| Lighthouse 점수 | > 90 | - |

## 🗓️ 개발 진행 상황

### Phase 1: 기초 설정 ✅
- [x] GitHub 저장소 생성
- [x] 프로젝트 구조 설계
- [x] README 작성

### Phase 2: 3D 환경 구축 🚧
- [ ] Next.js + TypeScript 초기화
- [ ] Three.js 설정
- [ ] 기본 3D 씬 구현
- [ ] 카메라 컨트롤

### Phase 3: 모델 시스템 📋
- [ ] SketchUp → GLB 변환
- [ ] 모델 로더 구현
- [ ] 모델 최적화

### Phase 4: 인터랙션 📋
- [ ] 드래그 앤 드롭
- [ ] 스냅 투 그리드
- [ ] 충돌 감지

### Phase 5: UI/UX 📋
- [ ] 가구 라이브러리
- [ ] 속성 패널
- [ ] 툴바

### Phase 6: 고급 기능 📋
- [ ] 저장/불러오기
- [ ] 공유 기능
- [ ] 내보내기

## 📝 개발 일지

### 2024-01-20
- 프로젝트 초기화
- GitHub 저장소 생성
- 기본 README 구조 작성
- 시스템 아키텍처 설계

## 🤝 기여 방법

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

MIT License - 자세한 내용은 [LICENSE](LICENSE) 파일 참조

## 🙏 Acknowledgments

- [USM Haller](https://www.usm.com) - 모듈형 가구 시스템 영감
- [Bosse](https://www.bosse.de) - 유연한 구성 철학
- [Three.js](https://threejs.org) - 3D 그래픽 엔진
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) - React 통합

---

<p align="center">Made with ❤️ by rubyluba</p>