import type { BlockType, ShapeType } from '../types';

export const BLOCK_META: Record<BlockType, { label: string; icon: string }> = {
  heading: { label: '목차', icon: 'H' },
  subheading: { label: '소목차', icon: 'h' },
  text: { label: '간글', icon: '¶' },
  diagram: { label: '그림', icon: '◻' },
  table: { label: '표', icon: '⊞' },
};

export const SHAPE_META: Record<ShapeType, { label: string }> = {
  rect: { label: '네모' },
  'wide-rect': { label: '직사각형' },
  square: { label: '정사각형' },
  diamond: { label: '마름모' },
  circle: { label: '원' },
  ellipse: { label: '타원' },
  triangle: { label: '세모' },
  line: { label: '연결선' },
  arrow: { label: '화살표' },
  'dashed-line': { label: '점선' },
};

export const TABLE_COL_OPTIONS = [2, 3, 4, 5, 6] as const;
