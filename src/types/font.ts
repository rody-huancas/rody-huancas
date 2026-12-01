export type FontWeight = 400 | 500 | 600 | 700 | 800;

export interface TextStyle {
  weight   : FontWeight;
  size     : number;
  tracking?: number;
}
