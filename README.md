# Modern Web Technologies – Sass, Tailwind CSS & Bootstrap

## 1. 프로젝트 소개 (Overview)

본 프로젝트는 현대적인 프론트엔드 개발 환경에서 활용되는 주요 CSS 기술과 프레임워크를 학습하고 실습하기 위한 프로젝트.
CSS의 한계를 보완하는 Sass(CSS Preprocessor)의 개념과 문법을 이해하고, Utility-First 방식의 Tailwind CSS 및 컴포넌트
기반의 Bootstrap의 특징과 사용 방법을 학습.
각 기술의 구조와 동작 원리를 이해하고 실제 웹 페이지 제작에 적용함으로써 효율적인 스타일시트 작성 및 현대적인 프론트엔드
개발 역량을 향상시키는 것을 목표.

## 2. 학습 목표 (Learning Objectives)

- Sass와 CSS 전처리기의 개념 및 역할 이해
- Sass의 두 문법(.sass와 .scss)의 차이 이해
- 변수, 중첩, 믹스인, 함수 및 모듈을 활용한 CSS 코드 작성
- Sass 컴파일 과정 및 CSS 변환 원리 이해
- Tailwind CSS의 Utility-First 방식 이해
- Tailwind CSS를 활용한 반응형 UI 구현
- Bootstrap의 주요 컴포넌트와 Grid System 이해
- Bootstrap을 활용한 반응형 웹 페이지 구현
- Sass, Tailwind CSS, Bootstrap의 특징 및 차이점 비교
- 프로젝트 특성에 적합한 CSS 기술 선택 능력 향상

## 3. 주요 학습 기술 (Technologies)

### 3.1 Sass (Syntactically Awesome Style Sheets)

기존 CSS의 한계를 보완하여 변수(Variables), 중첩(Nesting), 믹스인(Mixins), 함수(Functions), 모듈(Modules) 등의 기능을
제공함으로써 CSS를 보다 체계적이고 효율적으로 작성할 수 있도록 지원하는 CSS 전처리기(CSS Preprocessor).

**주요 학습 내용**

- Sass의 개념 및 CSS 전처리기의 역할
- Sass와 일반 CSS의 차이점
- Sass와 SCSS 문법의 차이점(Sass 는 두 문법의 통칭)
- 변수(Variables) 및 중첩(Nesting)
- 믹스인(Mixins) 및 함수(Functions)
- 상속(Extend) 및 연산(Operations)
- 모듈 시스템(@use, @forward)
- Sass 코드의 CSS 컴파일 과정
- Sass를 활용한 스타일시트 구조화 및 재사용

### 3.2 Tailwind CSS

HTML 요소에 미리 정의된 유틸리티 클래스를 적용하여 UI를 구성하는 Utility-First CSS 프레임워크.

**주요 학습 내용**

- Tailwind CSS 설치 및 개발 환경 설정
- Utility-First 개념
- 색상, 여백, 크기 및 타이포그래피 설정
- Flexbox 및 Grid 레이아웃
- 반응형 디자인(Responsive Design)
- Hover, Focus 등 상태별 스타일링
- 재사용 가능한 UI 구성
- Tailwind CSS를 활용한 웹 페이지 제작

### 3.3 Bootstrap

미리 정의된 CSS 클래스와 UI 컴포넌트를 활용하여 일관성 있는 반응형 웹 페이지를 빠르게 제작할 수
있도록 지원하는 프론트엔드 프레임워크.

**주요 학습 내용**

- Bootstrap 설치 및 CDN 적용
- Container 및 Grid System
- Breakpoints와 반응형 레이아웃
- Typography 및 Utilities
- Buttons, Cards, Navbar 등 주요 컴포넌트
- Forms 및 Form Validation
- Modal, Dropdown, Carousel 등 인터랙티브 컴포넌트
- Bootstrap을 활용한 웹 페이지 제작

## 4. 기술 비교 (Technology Comparison)

| 구분        | Sass                           | Tailwind CSS               | Bootstrap                 |
|-------------|--------------------------------|----------------------------|---------------------------|
| 기술 유형   | CSS 전처리기                   | CSS 프레임워크             | CSS 프레임워크             |
| 개발 방식   | 확장된 CSS 문법                | Utility-First              | Component 기반             |
| 주요 특징   | CSS 코드 구조화 및 재사용      | 유틸리티 클래스 조합        | 사전 정의된 UI 컴포넌트    |
| 스타일 적용 | Sass/SCSS 작성 후 CSS 컴파일   | HTML에 유틸리티 클래스 적용 | HTML에 컴포넌트 클래스 적용|
| 주요 장점   | 유지보수 및 코드 재사용성 향상 | 높은 디자인 자유도          | 빠르고 일관성 있는 UI 개발 |

## 5. 프로젝트 구성 (Project Structure)

```text
modern-web-technologies-sass-tailwind-css-bootstrap/
│
├── README.md
│
├── 01_Sass/
│   ├── README.md
│   ├── examples/
│   └── projects/
│
├── 02_TailwindCSS/
│   ├── README.md
│   ├── examples/
│   └── projects/
│
├── 03_Bootstrap/
│   ├── README.md
│   ├── examples/
```

## 6. 학습 진행 순서 (Learning Roadmap)

1. **Sass**
   - CSS 전처리기의 개념 및 역할 이해
   - Sass와 SCSS 문법 학습
   - 변수, 중첩, 믹스인 및 모듈 활용
   - Sass 컴파일 및 실습 프로젝트 제작

2. **Tailwind CSS**
   - Utility-First 개념 및 기본 문법 학습
   - 레이아웃과 반응형 UI 구현
   - 다양한 유틸리티 클래스를 활용한 웹 페이지 제작

3. **Bootstrap**
   - Grid System 및 주요 컴포넌트 학습
   - 반응형 웹 페이지 구현
   - Bootstrap 컴포넌트를 활용한 웹 페이지 제작

## 7. 기대 효과 (Expected Outcomes)

- CSS 전처리기의 개념과 활용 방법 이해
- 효율적인 CSS 작성 및 스타일시트 구조화 능력 향상
- 다양한 CSS 프레임워크를 활용한 UI 개발 능력 확보
- 반응형 웹 디자인 구현 능력 향상
- 재사용 가능한 스타일 및 UI 컴포넌트 설계 능력 향상
- 프로젝트 요구사항에 적합한 CSS 기술 선택 능력 향상

## 8. 개발 환경 (Development Environment)

- OS: Windows
- Editor: Visual Studio Code
- Browser: Google Chrome
- Language: HTML5, CSS3, JavaScript
- CSS Preprocessor: Sass (SCSS)
- CSS Framework: Tailwind CSS, Bootstrap
- Build Tool: Node.js / npm

## 9. 학습 목적 (Purpose)

본 프로젝트는 현대적인 프론트엔드 개발에 필요한 CSS 전처리기와 CSS 프레임워크의 개념 및 활용 방법을
학습하기 위한 프로젝트.
각 기술의 기본 개념과 문법을 이해하는 것에 그치지 않고, 실제 웹 페이지 제작과 비교 실습을 통해
스타일시트 작성의 효율성, UI 구현 방식 및 유지보수 측면의 차이를 경험하는 것을 목표.