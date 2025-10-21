export interface AnimatedIcon {
  id: string;
  title: string;
  svg: string;
  css: string;
}

export interface IconRegistry {
  [key: string]: AnimatedIcon;
}
