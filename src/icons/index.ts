import type { IconRegistry } from '../types/icon';
import { accessibility } from './accessibility';
import { alignEndHorizontal } from './align-end-horizontal';
import { alignEndVertical } from './align-end-vertical';
import { airVent } from './air-vent';
import { anchor } from './anchor';
import { apple } from './apple';
import { archive } from './archive';
import { atom } from './atom';
import { bell } from './bell';
import { brush } from './brush';
import { bubbles } from './bubbles';
import { bike } from './bike';
import { chartLine } from './chart-line';
import { chartScatter } from './chart-scatter';
import { chartSpline } from './chart-spline';
import { check } from './check';
import { clipboard } from './clipboard';
import { fan } from './fan';
import { keyboard } from './keyboard';
import { minus } from './minus';
import { orbit } from './orbit';
import { plus } from './plus';
import { rocket } from './rocket';
import { toggle } from './toggle';
import { trash } from './trash';
import { wifi } from './wifi';

export const iconRegistry: IconRegistry = {
  accessibility,
  airVent,
  alignEndHorizontal,
  alignEndVertical,
  anchor,
  apple,
  archive,
  atom,
  bell,
  brush,
  bubbles,
  bike,
  chartLine,
  chartScatter,
  chartSpline,
  check,
  clipboard,
  fan,
  keyboard,
  minus,
  orbit,
  plus,
  rocket,
  toggle,
  trash,
  wifi,
};

const getAllIcons = () => Object.values(iconRegistry);

const getIcon = (id: string) => iconRegistry[id];

// Get all CSS for global injection
const getAllIconsCSS = () => {
  return Object.values(iconRegistry)
    .map(icon => icon.css)
    .join('\n\n');
};

export { getAllIcons, getIcon, getAllIconsCSS };
