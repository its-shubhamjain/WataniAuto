// Metro turns an imported picture into an asset reference, which is a number.
declare module '*.png' {
  const source: number;
  export default source;
}

declare module '*.jpg' {
  const source: number;
  export default source;
}
