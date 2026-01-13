import appliances from './appliances.astro';
import babys from './babys.astro';
import bags from './bags.astro';
import beauty from './beauty.astro';
import books from './books.astro';
import car from './car.astro';
import consoles from './consoles.astro';
import electronics from './electronics.astro';
import hardware from './hardware.astro';
import health from './health.astro';
import home from './home.astro';
import industrial from './industrial.astro';
import kids from './kids.astro';
import men from './men.astro';
import motorcycle from './motorcycle.astro';
import music from './music.astro';
import ofertas from './ofertas.astro';
import pet from './pet.astro';
import phone from './phone.astro';
import shoes from './shoes.astro';
import sport from './sport.astro';
import toys from './toys.astro';
import watches from './watches.astro';
import goods from './goods.astro';
import women from './women.astro';

export const Icons = {
  appliances,
  babys,
  bags,
  beauty,
  books,
  car,
  consoles,
  electronics,
  hardware,
  health,
  home,
  industrial,
  kids,
  men,
  motorcycle,
  music,
  ofertas,
  pet,
  phone,
  shoes,
  sport,
  toys,
  watches,
  goods,
  women
} as const

export type IconNames = keyof typeof Icons