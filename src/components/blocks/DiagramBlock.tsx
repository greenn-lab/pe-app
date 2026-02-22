import { useState, useRef, useCallback } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Block, DiagramShape, ShapeType } from '../../types';
import { ShapeToolbar } from '../diagram/ShapeToolbar';
import { DiagramCanvas } from '../diagram/DiagramCanvas';

interface Props {
  block: Block;
  onShapesChange: (id: string, shapes: DiagramShape[]) => void;
  onHeightChange: (id: string, height: number) => void;
  onDelete: (id: string) => void;
  onCopy: (id: string) => void;
}

const DEFAULT_HEIGHT = 300;

export function DiagramBlock({ block, onShapesChange, onHeightChange, onDelete, onCopy }: Props) {
  const [activeTool, setActiveTool] = useState<ShapeType | 'select'>('select');
  const shapes = block.shapes ?? [];
  const height = block.diagramHeight ?? DEFAULT_HEIGHT;

  const resizeDragStart = useRef<{ y: number; h: number } | null>(null);

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: block.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  const handleResizeStart = (e: React.MouseEvent) => {
    e.preventDefault();
    resizeDragStart.current = { y: e.clientY, h: height };

    const onMouseMove = (me: MouseEvent) => {
      if (!resizeDragStart.current) return;
      const dy = me.clientY - resizeDragStart.current.y;
      const newH = Math.max(150, resizeDragStart.current.h + dy);
      onHeightChange(block.id, newH);
    };

    const onMouseUp = () => {
      resizeDragStart.current = null;
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  const handleShapesChange = useCallback(
    (newShapes: DiagramShape[]) => {
      onShapesChange(block.id, newShapes);
    },
    [block.id, onShapesChange]
  );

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

      <div className="pl-6">
        {/* 도형 툴바 */}
        <ShapeToolbar activeTool={activeTool} onSelect={setActiveTool} />

        {/* SVG 캔버스 */}
        <div
          className="bg-gray-50 border-t border-gray-100"
          style={{ height: `${height}px`, overflow: 'hidden' }}
        >
          <DiagramCanvas
            shapes={shapes}
            activeTool={activeTool}
            onShapesChange={handleShapesChange}
            onToolReset={() => setActiveTool('select')}
            height={height}
          />
        </div>

        {/* 하단 리사이즈 핸들 */}
        <div
          className="h-2 bg-gray-200 cursor-s-resize hover:bg-blue-300 transition-colors"
          onMouseDown={handleResizeStart}
        />
      </div>
    </div>
  );
}
