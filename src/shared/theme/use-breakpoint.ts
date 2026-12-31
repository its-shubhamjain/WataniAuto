import { useWindowDimensions } from 'react-native';

import { breakpoints } from './tokens';

export type Breakpoint = 'mobile' | 'tablet' | 'desktop';

export const breakpointForWidth = (width: number): Breakpoint =>
  width >= breakpoints.desktop ? 'desktop' : width >= breakpoints.tablet ? 'tablet' : 'mobile';

export const useBreakpoint = () => breakpointForWidth(useWindowDimensions().width);
