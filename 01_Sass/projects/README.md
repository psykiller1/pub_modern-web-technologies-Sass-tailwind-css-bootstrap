# Sass 실습

`examples`의 01부터 14까지 학습한 뒤, 이 디렉터리에 직접 페이지를 작성.

## 프로젝트 01 · 학습 대시보드

`01_learning_dashboard/index.html`을 브라우저에서 열고, 카드 표면과 버튼은 믹스인으로 재사용하고, 색상은 SCSS 변수로 관리.
창 너비를 줄여 카드가 한 열로 바뀌는지 확인

SCSS 를 수정한 뒤 프로젝트 디렉터리에서 CSS를 다시 생성.

```bash
cd 01_learning_dashboard
npx sass styles.scss styles.css
```

HTML 은 컴파일 결과인 `styles.css`를 연결.