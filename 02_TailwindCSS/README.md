# 02. Tailwind CSS

Utility-First 방식으로 HTML 클래스만으로 화면을 구성하는 순서로 학습.
**Utility-First 방식은 미리 정의된 작은 단일 목적의 유틸리티 클래스를 조합해 스타일을 만드는 방식**

예제는 Tailwind CSS v4 Play CDN 으로 브라우저에서 바로 열리고,
배포용 정적 CSS를 만드는 CLI 순서는 `examples/01_environment.html` 하단 주석에 배치.

## 학습 순서

| 순서 | 파일                                      | 내용                               |
| ---- | ----------------------------------------- | ---------------------------------- |
| 01   | `examples/01_environment.html`            | Play CDN, @theme, CLI 빌드         |
| 02   | `examples/02_utility_first.html`          | 유틸리티 클래스 조합               |
| 03   | `examples/03_color_spacing_type.html`     | 색, 여백, 크기, 글자               |
| 04   | `examples/04_flex_grid.html`              | Flexbox, Grid                      |
| 05   | `examples/05_responsive.html`             | `sm` `md` `lg` 반응형              |
| 06   | `examples/06_states.html`                 | `hover, focus, group, peer`        |
| 07   | `examples/07_reusable_ui.html`            | 반복 조합과 `@apply`               |
| 08   | `examples/08_landing_page.html`           | 같은 랜딩 화면의 Tailwind CSS 구현 |
| 09   | `examples/09_dark_mode.html`              | `dark:` 변형과 수동 테마 전환       |
| 10   | `examples/10_container.html`              | `container` 페이지 폭 제한         |

파일을 브라우저로 연 뒤 창 너비를 바꿔 05, 08 의 열 개수를 확인.

`projects` 디렉터리는 예제 학습 뒤 직접 페이지를 만드는 공간.