import type { BlockType, AppState, Block, DiagramShape } from '../types';
import { BlockPalette } from './BlockPalette';
import { AnswerCanvas } from './AnswerCanvas';

interface Props {
  state: AppState;
  blocks: Block[];
  canUndo: boolean;
  canRedo: boolean;
  onBlocksChange: (blocks: Block[]) => void;
  onUndo: () => void;
  onRedo: () => void;
  onBack: () => void;
}

function generateId() {
  return `block-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function createBlock(type: BlockType, tableCols?: number): Block {
  const base = { id: generateId(), type, content: '' };
  if (type === 'table') {
    const cols = tableCols ?? 2;
    return {
      ...base,
      tableCols: cols,
      tableData: [Array(cols).fill(''), Array(cols).fill('')],
    };
  }
  if (type === 'diagram') {
    return { ...base, shapes: [] as DiagramShape[], diagramHeight: 300 };
  }
  return base;
}

export function EditorScreen({
  state,
  blocks,
  canUndo,
  canRedo,
  onBlocksChange,
  onUndo,
  onRedo,
  onBack,
}: Props) {
  const handleAddBlock = (type: BlockType, tableCols?: number) => {
    onBlocksChange([...blocks, createBlock(type, tableCols)]);
  };

  return (
    <div className="flex flex-col h-screen">
      {/* 상단 툴바 */}
      <header className="flex items-center gap-3 px-4 py-2 bg-white border-b border-gray-200 shrink-0">
        <button
          onClick={onBack}
          className="text-sm text-gray-500 hover:text-gray-800 cursor-pointer px-2 py-1 rounded hover:bg-gray-100"
        >
          ← 처음으로
        </button>
        <div className="flex-1" />
        <span className="text-xs text-gray-400 font-medium">
          {state.examType === 'exam1' ? '1교시' : '2교시'}
        </span>
        <div className="flex gap-1">
          <button
            onClick={onUndo}
            disabled={!canUndo}
            className="text-sm px-3 py-1 rounded border border-gray-200 disabled:opacity-30 hover:bg-gray-50 cursor-pointer"
            title="Ctrl+Z"
          >
            ← Undo
          </button>
          <button
            onClick={onRedo}
            disabled={!canRedo}
            className="text-sm px-3 py-1 rounded border border-gray-200 disabled:opacity-30 hover:bg-gray-50 cursor-pointer"
            title="Ctrl+Shift+Z"
          >
            Redo →
          </button>
        </div>
      </header>

      {/* 본문 */}
      <div className="flex flex-1 overflow-hidden">
        <BlockPalette onAddBlock={handleAddBlock} />
        <AnswerCanvas question={state.question} blocks={blocks} onBlocksChange={onBlocksChange} />
      </div>
    </div>
  );
}
