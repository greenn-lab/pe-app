import { useState } from 'react';
import type { BlockType } from '../types';
import { BLOCK_META, TABLE_COL_OPTIONS } from '../constants/blocks';

interface Props {
  onAddBlock: (type: BlockType, tableCols?: number) => void;
}

const BLOCK_TYPES: BlockType[] = ['heading', 'subheading', 'text', 'diagram', 'table'];

export function BlockPalette({ onAddBlock }: Props) {
  const [showTablePicker, setShowTablePicker] = useState(false);

  const handleClick = (type: BlockType) => {
    if (type === 'table') {
      setShowTablePicker((prev) => !prev);
    } else {
      onAddBlock(type);
    }
  };

  const handleTableCols = (cols: number) => {
    onAddBlock('table', cols);
    setShowTablePicker(false);
  };

  return (
    <div className="w-60 shrink-0 bg-white border-r border-gray-200 flex flex-col h-full">
      <div className="p-4 border-b border-gray-100">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">블록 추가</p>
      </div>

      <div className="flex flex-col gap-2 p-4">
        {BLOCK_TYPES.map((type) => {
          const meta = BLOCK_META[type];
          return (
            <div key={type} className="relative">
              <button
                onClick={() => handleClick(type)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg border border-gray-200 bg-white hover:bg-blue-50 hover:border-blue-300 transition-colors cursor-pointer text-left"
              >
                <span className="text-lg font-mono text-gray-500 w-6 text-center">{meta.icon}</span>
                <span className="text-sm font-medium text-gray-700">{meta.label}</span>
              </button>

              {/* 표 열 수 선택 팝업 */}
              {type === 'table' && showTablePicker && (
                <div className="absolute left-0 top-full mt-1 z-20 bg-white border border-gray-200 rounded-lg shadow-lg p-3 w-full">
                  <p className="text-xs text-gray-500 mb-2">열 수 선택</p>
                  <div className="flex gap-1.5">
                    {TABLE_COL_OPTIONS.map((col) => (
                      <button
                        key={col}
                        onClick={() => handleTableCols(col)}
                        className="flex-1 py-1.5 text-sm font-medium border border-gray-200 rounded hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-colors cursor-pointer"
                      >
                        {col}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
