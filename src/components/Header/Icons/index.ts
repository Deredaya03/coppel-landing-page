import ArrowDown from './ArrowDown.astro'
import CardCreditIcon from './CardCreditIcon.astro';
import CarIcon from './CarIcon.astro';
import DepartamentIcon from './DepartamentIcon.astro';
import LocIcon from './LocIcon.astro';
import LogIcon from './LogIcon.astro';
import OrdRetIcon from './OrdRetIcon.astro';
import QuestIcon from './QuestIcon.astro';
import SellIcon from './SellIcon.astro';
import ServiceIcon from './ServiceIcon.astro';
import StoresIcon from './StoresIcon.astro';
import TagIcon from './TagIcon.astro';
import TelIcon from './TelIcon.astro';

export const Icons = {
  ArrowDown,
  CardCreditIcon,
  CarIcon,
  DepartamentIcon,
  LocIcon,
  LogIcon,
  OrdRetIcon,
  QuestIcon,
  SellIcon,
  ServiceIcon,
  StoresIcon,
  TagIcon,
  TelIcon
} as const;

export type IconNames = keyof typeof Icons;
