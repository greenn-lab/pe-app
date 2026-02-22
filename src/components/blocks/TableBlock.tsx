import { useRef } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Block } from '../../types';

interface Props {
  block: Block;
  onChange: (id: string, tableData: string[][]) => void;
  onDelete: (id: string) => void;
  onCopy: (id: string) => void;
}

export function TableBlock({ block, onChange, onDelete, onCopy }: Props) {
  const tableData = block.tableData ?? [[]];
  const cols = block.tableCols ?? 2;
  const cellRefs = useRef<(HTMLTableCellElement | null)[][]>([]);

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: block.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  const updateCell = (rowIdx: number, colIdx: number, value: string) => {
    const newData = tableData.map((row) => [...row]);
    newData[rowIdx][colIdx] = value;
    onChange(block.id, newData);
  };

  const addRow = () => {
    const newData = [...tableData, Array(cols).fill('')];
    onChange(block.id, newData);
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLTableCellElement>,
    rowIdx: number,
    colIdx: number
  ) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const isLast = rowIdx === tableData.length - 1 && colIdx === cols - 1;
      if (isLast) {
        addRow();
        // 새 행 추가 후 첫 셀로 포커스 이동
        setTimeout(() => {
          cellRefs.current[rowIdx + 1]?.[0]?.focus();
        }, 0);
      } else {
        const nextCol = (colIdx + 1) % cols;
        const nextRow = colIdx === cols - 1 ? rowIdx + 1 : rowIdx;
        cellRefs.current[nextRow]?.[nextCol]?.focus();
      }
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="group relative bg-white border border-gray-200 rounded-lg mb-2"
    >
      {/* 드래그 핸들 */}
      <div
        {...attributes}
        {...listeners}
        className="absolute left-0 top-0 bottom-0 w-6 flex items-center justify-center cursor-grab text-gray-300 hover:text-gray-500 select-none z-10"
      >
        ⠿
      </div>

      {/* 우측 버튼 */}
      <div className="absolute right-2 top-2 hidden group-hover:flex gap-1 z-10">
        <button
          onClick={() => onCopy(block.id)}
          className="text-xs px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded text-gray-600 cursor-pointer"
        >
          복사
        </button>
        <button
          onClick={() => onDelete(block.id)}
          className="text-xs px-2 py-1 bg-red-50 hover:bg-red-100 rounded text-red-500 cursor-pointer"
        >
          삭제
        </button>
      </div>

      <div className="pl-8 pr-20 py-3">
        <table className="w-full border-collapse text-sm">
          <tbody>
            {tableData.map((row, rowIdx) => (
              <tr key={rowIdx}>
                {row.map((cell, colIdx) => (
                  <td
                    key={colIdx}
                    ref={(el) => {
                      if (!cellRefs.current[rowIdx]) cellRefs.current[rowIdx] = [];
                      cellRefs.current[rowIdx][colIdx] = el;
                    }}
                    contentEditable
                    suppressContentEditableWarning
                    onInput={(e) => updateCell(rowIdx, colIdx, (e.target as HTMLElement).innerText)}
                    onKeyDown={(e) => handleKeyDown(e, rowIdx, colIdx)}
                    className={`border border-gray-300 px-2 py-1 min-w-16 outline-none focus:bg-blue-50 ${
                      rowIdx === 0 ? 'bg-gray-100 font-semibold text-gray-700' : 'text-gray-700'
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <button
          onClick={addRow}
          className="mt-2 text-xs text-gray-400 hover:text-gray-600 cursor-pointer"
        >
          + 행 추가
        </button>
      </div>
    </div>
  );
}
