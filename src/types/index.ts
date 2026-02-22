export type ExamType = 'exam1' | 'exam2';

export type BlockType = 'heading' | 'subheading' | 'text' | 'diagram' | 'table';

export type ShapeType =
  | 'rect'
  | 'wide-rect'
  | 'square'
  | 'diamond'
  | 'circle'
  | 'ellipse'
  | 'triangle'
  | 'line'
  | 'arrow'
  | 'dashed-line';

export interface DiagramShape {
  id: string;
  type: ShapeType;
  x: number;
  y: number;
  width: number;
  height: number;
  text: string;
  // 연결선/화살표 전용
  x2?: number;
  y2?: number;
  fromShapeId?: string;
  toShapeId?: string;
}

export interface Block {
  id: string;
  type: BlockType;
  content: string; // heading, subheading, text 전용
  shapes?: DiagramShape[]; // diagram 전용
  tableData?: string[][]; // table 전용 (행 x 열)
  tableCols?: number; // table 전용
  diagramHeight?: number; // diagram 전용
}

export interface AppState {
  examType: ExamType;
  question: string;
  blocks: Block[];
}

// history 관리는 useHistory 훅에서 AppState['blocks']를 대상으로 처리
// { past: Block[][], present: Block[], future: Block[][] }
