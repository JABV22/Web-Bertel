export type Graphics = {
  table?: (string | number)[][];
  tables?: (string | number)[][][];
  chart?: string;
  boxes?: number[][];
  polygons?: boolean;
  package?: boolean;
  speeds?: number[][];
  figures?: number[][];
  figure?: number[];
  arrows?: boolean;
  train?: boolean;
};
export function renderGraphic(graphics: Graphics, container: HTMLElement, index?: number, file?: string): void;