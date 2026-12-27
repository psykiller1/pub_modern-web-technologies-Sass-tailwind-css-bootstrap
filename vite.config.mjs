// ============================================================================================================
//  vite.config.mjs — Vite 설정 파일 (ES Module, .mjs 확장자)
//
//  Vite 가 dev/build 실행 시 가장 먼저 읽는 설정 파일.
//  프로젝트 루트에 위치해야 하며, 내용이 바뀌면 dev 서버가 자동 재시작.
// ============================================================================================================

// ── 임포트 ────────────────────────────────────────────────────────────────────────────

import { defineConfig } from 'vite';
// ① defineConfig : Vite 가 제공하는 설정 객체 헬퍼.
//    `export default defineConfig({...})` 형태가 Vite 공식 권장 패턴.

import { NodePackageImporter } from 'sass';
// ② NodePackageImporter : Dart Sass 의 `pkg:` 스킴 임포터.
//    SCSS 안의 `@import "pkg:bootstrap/scss/..."` 를 만나면
//    node_modules 폴더에서 해당 패키지를 찾아 경로를 해석.
//    ※ NodePackageImporter 없이는 pkg: 임포트를 해석 못해 SCSS 컴파일 에러 발생.
//    ※ Sass 1.x 에서 제공 (sass@2.x 는 Vite 8 과 비호환이므로 1.x 유지 필수)

import { resolve, dirname } from 'node:path';
// ③ resolve : 여러 경로 조각을 하나의 절대 경로로 합침.
//      예) resolve('F:\\proj', 'index.html') → 'F:\\proj\\index.html'
//    dirname : 경로에서 마지막 파일명 부분을 제거한 상위 디렉토리 반환.
//      예) dirname('F:\\proj\\vite.config.mjs') → 'F:\\proj'
//    ※ 'node:path' 처럼 node: 접두사 = Node.js 내장 모듈임을 명시하는 표기.

import { fileURLToPath } from 'node:url';
// ④ fileURLToPath : file:// 형태의 URL 을 OS 파일 경로 문자열로 변환.
//    ESM 에서는 현재 파일 경로를 `import.meta.url`(file:///F:/... 형태 URL)로만
//    알 수 있고, 이를 일반 경로로 바꾸는 데 사용.

// ── __dirname 복원 ─────────────────────────────────────────────────────────────────────────

// .mjs 는 ESM 이라 CommonJS 의 __dirname(현재 파일 디렉토리 경로 전역변수)이 없음.
// → import.meta.url 로부터 직접 계산해서 같은 이름의 상수를 만들어 사용.
//   이렇게 하면 아래 코드에서 `resolve(__dirname, ...)` 를 CommonJS 와 동일하게 쓸 수 있음.
const __dirname = dirname(fileURLToPath(import.meta.url));
//    동작 순서 : import.meta.url → 'file:///F:/Project/.../vite.config.mjs'
//               → fileURLToPath → 'F:\\Project\\...\\vite.config.mjs'
//               → dirname        → 'F:\\Project\\...'(프로젝트 루트)
//    ( Node 20.11+ 라면, `import.meta.dirname` 을 바로 적용 가능 )

// ── 설정 본문 ──────────────────────────────────────────────────────────────────────────────

export default defineConfig({
    // ⑤ css.preprocessorOptions.scss.importers
    //    Vite 가 .scss 파일을 sass 로 컴파일할 때 사용할 임포터 목록.
    //    NodePackageImporter 를 등록하면 `pkg:bootstrap/...` 형태의
    //    임포트를 Sass 가 node_modules 기준으로 해석 가능.
    //    ※ pkg: 를 안 쓰고 상대경로로 바꾸면 이 설정 없이도 동작하지만,
    //       pkg: 방식이 패키지 이동/버전 관리에 더 안전해서 권장.
    css: {
        preprocessorOptions: {
            scss: {
                importers: [new NodePackageImporter()],
            },
        },
    },

    // ⑥ build.rollupOptions.input
    //    `vite build` 시 "빌드할 HTML 엔트리" 목록.
    //    기본값은 루트의 index.html 단 하나 → 등록하지 않은 HTML 은 dist/ 에 생성 안 됨.
    //    MPA(페이지별 독립 HTML) 프로젝트에서는 모든 HTML 을 여기에 등록해야 함.
    //    - 키(main, ex09) : 출력 파일명의 기준이 되는 이름표일 뿐,
    //                       실제 경로는 resolve() 의 두 번째 인자로 결정.
    //    - resolve(__dirname, 'index.html')
    //        → 'F:\\Project\\...\\index.html' (프로젝트 루트 페이지)
    //    - resolve(__dirname, '03_Bootstrap/examples/09_sass_customization/index.html')
    //        → 예제 09 페이지의 절대 경로
    build: {
        rollupOptions: {
            input: {
                main: resolve(__dirname, 'index.html'),
                ex09: resolve(__dirname, '03_Bootstrap/examples/09_sass_customization/index.html'),
            },
        },
    },
});
//    ※ HTML 이 많아지면 위 input 을 일일이 쓰기 어려우므로
//       fast-glob 으로 모든 .html 을 자동 수집하는 방식으로 확장 가능.
//       → custom2.scss 하단 "MPA 개발 방식" 섹션 참고.

// ----------------------------------------------------------------------------------------------------
// Node 20.11+ 에서의 __dirname 설정


// import { defineConfig } from 'vite';
// import { NodePackageImporter } from 'sass';
// import { resolve } from 'node:path';

// const __dirname = import.meta.dirname;

// export default defineConfig({
//     css: {
//         preprocessorOptions: {
//             scss: {
//                 importers: [new NodePackageImporter()],
//             },
//         },
//     },
//     build: {
//         rollupOptions: {
//             input: {
//                 main: resolve(__dirname, 'index.html'),
//                 ex09: resolve(__dirname, '03_Bootstrap/examples/09_sass_customization/index.html'),
//             },
//         },
//     },
// });

// ----------------------------------------------------------------------------------------------------
// MPA 개발 방식에서의 fast-glob 를 이용한 HTML 자동 수집


// import { defineConfig } from 'vite';
// import { NodePackageImporter } from 'sass';
// import { resolve } from 'node:path';
// import fg from 'fast-glob';
// // ※ fast-glob 은 Vite 가 내부적으로 사용하지만, 설정 파일에서 직접 import 하려면
// //    프로젝트에 설치되어 있어야 함. 설치 명령: npm i -D fast-glob

// const __dirname = import.meta.dirname;

// // ① 프로젝트 내 모든 .html 파일 목록을 수집하여 배열로 반환. (node_modules, dist 제외)
// // ※ fs.sync() : fast-glob 라이브러리의 동기 버전 함수로, 파일 시스템에서 glob 패턴에
// //                맞는 파일 목록을 동기적으로 가져와 배열로 반환.
// // ※ cwd: 현재 작업 디렉토리 (프로젝트 루트)
// // ※ ignore: 제외할 경로 패턴 (node_modules 와 dist 폴더 제외)
// const htmlFiles = fg.sync('**/*.html', {
//     cwd: __dirname,
//     ignore: ['node_modules/**', 'dist/**'],
// });
// //    → ['index.html', '03_Bootstrap/examples/09_sass_customization/index.html', ...]

// // ② 파일 경로를 이용해 input(Key)에 할당될 객체의 키와 값을 생성.
// //   경로 구분자(/)를 '_' 로 바꿔 파일명으로 적합하도록 변경.
// //   ※ Object.fromEntries() : 인수는 2차원 배열이어야 하고, 각 항목(1차원 배열)이 [키, 값] 형태의
// //                             2개 요소 배열이어야 하며, 이를 key:value 쌍으로 하는 객체를 반환하는
// //                             정적 메서드.
// const input = Object.fromEntries(
//     htmlFiles.map((file) => [
//         file.replace(/\.html$/, '').replaceAll('/', '_'),   // 파일명에서 .html 제거하고 / 를 _ 로 대체
//         resolve(__dirname, file),                           // 파일의 절대 경로 생성
//     ])
// );
// //    → { 'index': 'F:\...\index.html',
// //        '03_Bootstrap_examples_09_sass_customization_index': 'F:\...\index.html', ... }

// export default defineConfig({
//     css: {
//         preprocessorOptions: {
//             scss: {
//                 importers: [new NodePackageImporter()],
//             },
//         },
//     },
//     build: {
//         rollupOptions: { input },   // ③ 수집된 전체 HTML 을 엔트리로 등록
//     },
// });