/** Values read from the Watani Auto Figma file. Names describe purpose, so a light theme can be added later. */
export const colors = {
  background: '#181B20',
  surface: '#1F2A35',
  surfaceEnd: '#1E262E',
  primary: '#2061A8',
  primaryEnd: '#0078DC',
  accent: '#08D9E6',
  accentEnd: '#1959A8',
  success: '#02B66A',
  warning: '#FFB11B',
  warningGlow: 'rgba(255, 177, 27, 0.5)',
  error: '#F62424',
  /** Lighter than `error`, because small red text is hard to read on the dark background. */
  errorText: '#FF7A7A',
  /** Behind white error text, and the border of a wrong field on glass. */
  errorFill: '#E71515',
  text: '#FFFFFF',
  textSecondary: 'rgba(255, 255, 255, 0.87)',
  textMuted: 'rgba(255, 255, 255, 0.57)',
  field: 'rgba(24, 27, 32, 0.35)',
  fieldBorder: 'rgba(255, 255, 255, 0.57)',
  panel: 'rgba(24, 27, 32, 0.55)',
  glassTop: 'rgba(255, 255, 255, 0.16)',
  glassBottom: 'rgba(255, 255, 255, 0.04)',
  glassClear: 'rgba(255, 255, 255, 0)',
  glassBorder: 'rgba(255, 255, 255, 0.5)',
  /** The website header fades from the first to the second. */
  headerTop: '#000000',
  headerBottom: 'rgba(0, 0, 0, 0.4)',
  /** Top of the highlight behind a brand under the pointer. It fades to `tile`. */
  brandHighlight: 'rgba(255, 255, 255, 0.4)',
  shadow: 'rgba(0, 0, 0, 0.24)',
  backdrop: 'rgba(0, 0, 0, 0.7)',
  tile: 'rgba(255, 255, 255, 0.1)',
  photoTop: '#3B4753',
  /** The desert in the sign-in photo, for the space below it. */
  photoSand: '#A9803F',
  photoSandClear: 'rgba(169, 128, 63, 0)',
  clear: 'rgba(24, 27, 32, 0)',
  shadeTop: 'rgba(24, 27, 32, 0.25)',
  shadeMiddle: 'rgba(24, 27, 32, 0.45)',
  shadeForm: 'rgba(24, 27, 32, 0.65)',
  shadeBottom: 'rgba(24, 27, 32, 0.9)',
  border: 'rgba(255, 255, 255, 0.16)',
  footerLine: '#262B33',
} as const;

export const spacing = { xs: 8, sm: 16, md: 24, lg: 32, xl: 40, xxl: 48 } as const;

export const radius = { web: 2, sm: 4, md: 6 } as const;

export const fonts = {
  regular: 'Alexandria_400Regular',
  medium: 'Alexandria_500Medium',
  bold: 'Alexandria_700Bold',
} as const;

export const typography = {
  hero: { fontFamily: fonts.medium, fontSize: 50, lineHeight: 60 },
  display: { fontFamily: fonts.medium, fontSize: 32, lineHeight: 44 },
  title: { fontFamily: fonts.medium, fontSize: 24, lineHeight: 32 },
  heading: { fontFamily: fonts.medium, fontSize: 20, lineHeight: 28 },
  bodyLarge: { fontFamily: fonts.regular, fontSize: 16, lineHeight: 24 },
  body: { fontFamily: fonts.regular, fontSize: 14, lineHeight: 22 },
  caption: { fontFamily: fonts.regular, fontSize: 12, lineHeight: 18 },
  overline: { fontFamily: fonts.regular, fontSize: 10, lineHeight: 14 },
} as const;

export const breakpoints = { tablet: 768, desktop: 1200 } as const;

export const layout = { controlHeight: 56, fieldHeight: 52, tabBarHeight: 60, brandBarHeight: 80, siteNavHeight: 100, brandRowHeight: 80, siteGutter: 100, contentMaxWidth: 1240 } as const;
