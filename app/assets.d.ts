// esbuild file 로더로 불러오는 이미지 — 가져오면 배포된 파일 경로(문자열)가 됩니다.
declare module '*.png' {
  const src: string;
  export default src;
}
declare module '*.jpg' {
  const src: string;
  export default src;
}
declare module '*.svg' {
  const src: string;
  export default src;
}
