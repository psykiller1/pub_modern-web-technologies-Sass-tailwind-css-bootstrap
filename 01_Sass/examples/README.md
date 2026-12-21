# 01. Sass(Syntactically Awesome Style Sheets)

CSS 전처리기 Sass의 개념, SCSS 문법, 재사용 기능, 모듈, 컴파일 순서로 학습.
주석은 `/* */` 여러줄 주석과 `//` 한줄 주석이 있으며, `//` 주석은 컴파일 결과 CSS에 남지 않음.

## 학습 순서

예제 디렉터리 `examples`에서 파일 번호를 따름.

| 순서 | Sass 소스                                         | 브라우저 미리보기                         | 내용                                                               |
| ---- | ------------------------------------------------- | ----------------------------------------- | ----------------------------------------------------------------- |
| 01   | `examples/01_sass_concept.scss`                   | `examples/01_sass_concept.html`           | 전처리기 개념, 컴파일 타임 변수                                    |
| 02   | `examples/02_sass_vs_css.scss`                    | `examples/02_sass_vs_css.html`            | CSS와 Sass의 역할, 런타임 속성과 함께 쓰기                         |
| 03   | `examples/03_indented_sass_syntax.sass`           | `examples/03_indented_sass_syntax.html`   | .sass 들여쓰기 문법                                                |
| 04   | `examples/04_scss_syntax.scss`                    | `examples/04_scss_syntax.html`            | SCSS 문법. 03과 같은 규칙                                          |
| 05   | `examples/05_variables.scss`                      | `examples/05_variables.html`              | 변수, `!default`, 범위, 보간                                       |
| 06   | `examples/06_nesting.scss`                        | `examples/06_nesting.html`                | 중첩, `&`, 미디어 쿼리                                             |
| 07   | `examples/07_mixins.scss`                         | `examples/07_mixins.html`                 | 믹스인, 인자, `@content`                                           |
| 08   | `examples/08_functions.scss`                      | `examples/08_functions.html`              | 함수, 내장 모듈 함수, map, list                                    |
| 09   | `examples/09_extend.scss`                         | `examples/09_extend.html`                 | `@extend`, 자리표시자                                              |
| 10   | `examples/10_operations.scss`                     | `examples/10_operations.html`             | 연산, 조건 `@if`, 반복 `@for`, `@each`, `while`                    |
| 11   | `examples/11_modules/main.scss`, `configure.scss` | 같은 폴더의 `main.html`, `configure.html` | 모듈, `@use`, `@forward`, `with`                                   |
| 12   | `examples/13_stylesheet_structure/main.scss`      | 같은 폴더의 `main.html`                   | 파일 구조 연습 - 디자인 토큰, 기본 스타일, 레이아웃, 구성요소 분리  |
| 13   | `examples/14_landing/styles.scss`                 | `examples/14_landing/index.html`          | 화면 구현 연습 - 같은 랜딩 화면의 Sass 구현                        |

## 컴파일

- Sass 소스는 브라우저에서 직접 열 수 없으므로 먼저 CSS로 컴파일.
- Node.js 가 필요.
- 예를 들어 01번은 `examples` 디렉터리에서 다음 명령을 실행하고 HTML 을 실행.

```bash
npx sass 01_sass_concept.scss 01_sass_concept.css
```

- 각 소스 옆의 `.html`은 해당 `.css`를 불러오는 테스트 화면.
- 예제 HTML을 열어 변경 결과를 확인.
```

Partial(부분 파일) 파일 이름이 `_`로 시작하므로 직접 컴파일할 필요는 없음. ( 차후 학습 예정 )
`projects` 디렉터리는 위 예제를 학습한 뒤 직접 페이지를 만드는 공간.

.css.map 파일은 **CSS 소스맵(source map)** 파일로써, 컴파일된 CSS의 각 부분이 원래 어느 .scss 또는 .sass 소스에서
왔는지 연결. 브라우저 개발자 도구에서 컴파일된 CSS 대신 원본 Sass 파일과 줄 번호를 보며 디버깅할 때 사용.
배포시에는 .scss 파일과 .css.map 파일을 제외하고 배포하는 것이 일반적.

Sass 는 기본적으로 소스맵을 함께 생성. 예를 들어:
```bash
npx sass 01_sass_concept.scss 01_sass_concept.css
```
위명령은 01_sass_concept.css.map 파일을 만들고, 생성된 CSS 끝에는 보통 소스맵 위치를 가리키는 주석이 포함.
테스트 페이지를 표시하는 데 .map 파일은 필요하지 않음.
원본 Sass 로 추적하는 디버깅에 쓸 수 있고, 필요 없다면 --no-source-map 옵션으로 생성하지 않을 수 있음.
```bash
npx sass --no-source-map 01_sass_concept.scss 01_sass_concept.css
```

각 HTML 하단의 예제 카드 아래의 내용은 Sass 학습용 공통 HTML 템플릿의 일부로, 각 SCSS 예제가 다양한 선택자를
실습할 수 있도록 미리 넣어둔 플레이스홀더.