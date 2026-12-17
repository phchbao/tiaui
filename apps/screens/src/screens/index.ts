import type { SampleScreen } from '../types';
import { dashboardScreen } from './DashboardScreen';
import { detailScreen } from './DetailScreen';
import { formScreen } from './FormScreen';
import { guideScreen } from './GuideScreen';
import { listScreen } from './ListScreen';
import { loginScreen } from './LoginScreen';

export const sampleScreens: readonly SampleScreen[] = [
  loginScreen,
  dashboardScreen,
  listScreen,
  formScreen,
  detailScreen,
  guideScreen,
];
