import { useRef, useState, useCallback } from 'react';
import type { DiagramShape, ShapeType } from '../../types';
import { ShapeItem } from './ShapeItem';

interface Props {
  shapes: DiagramShape[];
  activeTool: ShapeType | 'select';
  onShapesChange: (shapes: DiagramShape[]) => void;
  onToolReset: () => void;
  height: number;
}

function generateId() {
  return `shape-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function defaultSize(type: ShapeType): { width: number; height: number } {
  switch (type) {
    case 'square':
      return { width: 80, height: 80 };
    case 'wide-rect':
      return { width: 120, height: 60 };
    case 'circle':
      return { width: 80, height: 80 };
    case 'line':
    case 'arrow':
    case 'dashed-line':
      return { width: 100, height: 20 };
    default:
      return { width: 100, height: 60 };
  }
}

export function DiagramCanvas({ shapes, activeTool, onShapesChange, onToolReset, height }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const drawStart = useRef<{ x: number; y: number } | null>(null);
  const [preview, setPreview] = useState<{ x: number; y: number; w: number; h: number } | null>(
    null
  );

  const getSvgPoint = (e: React.MouseEvent) => {
    const rect = svgRef.current!.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (activeTool === 'select') return;
    const pt = getSvgPoint(e);
    drawStart.current = pt;
    setPreview({ x: pt.x, y: pt.y, w: 0, h: 0 });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!drawStart.current) return;
    const pt = getSvgPoint(e);
    const x = Math.min(drawStart.current.x, pt.x);
    const y = Math.min(drawStart.current.y, pt.y);
    const w = Math.abs(pt.x - drawStart.current.x);
    const h = Math.abs(pt.y - drawStart.current.y);
    setPreview({ x, y, w, h });
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (!drawStart.current || activeTool === 'select') return;
    const pt = getSvgPoint(e);
    const x = Math.min(drawStart.current.x, pt.x);
    const y = Math.min(drawStart.current.y, pt.y);
    let w = Math.abs(pt.x - drawStart.current.x);
    let h = Math.abs(pt.y - drawStart.current.y);

    // 최소 크기
    const def = defaultSize(activeTool);
    if (w < 10) w = def.width;
    if (h < 10) h = def.height;

    const newShape: DiagramShape = {
      id: generateId(),
      type: activeTool,
      x,
      y,
      width: w,
      height: h,
      text: '',
    };

    onShapesChange([...shapes, newShape]);
    setSelectedId(newShape.id);
    drawStart.current = null;
    setPreview(null);
    onToolReset();
  };

  const handleSvgClick = () => {
    if (activeTool === 'select') setSelectedId(null);
  };

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedId) {
        onShapesChange(shapes.filter((s) => s.id !== selectedId));
        setSelectedId(null);
      }
    },
    [selectedId, shapes, onShapesChange]
  );

  const moveShape = (id: string, dx: number, dy: number) => {
    onShapesChange(shapes.map((s) => (s.id === id ? { ...s, x: s.x + dx, y: s.y + dy } : s)));
  };

  const resizeShape = (id: string, width: number, height: number) => {
    onShapesChange(shapes.map((s) => (s.id === id ? { ...s, width, height } : s)));
  };

  const changeText = (id: string, text: string) => {
    onShapesChange(shapes.map((s) => (s.id === id ? { ...s, text } : s)));
  };

  return (
    <svg
      ref={svgRef}
      width="100%"
      height={height}
      tabIndex={0}
      style={{
        cursor: activeTool === 'select' ? 'default' : 'crosshair',
        outline: 'none',
        display: 'block',
      }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onClick={handleSvgClick}
      onKeyDown={handleKeyDown}
    >
      {shapes.map((shape) => (
        <ShapeItem
          key={shape.id}
          shape={shape}
          selected={selectedId === shape.id}
          onSelect={setSelectedId}
          onMove={moveShape}
          onResize={resizeShape}
          onTextChange={changeText}
        />
      ))}

      {/* 드로잉 미리보기 */}
      {preview && activeTool !== 'select' && (
        <rect
          x={preview.x}
          y={preview.y}
          width={preview.w}
          height={preview.h}
          fill="rgba(59,130,246,0.1)"
          stroke="#3b82f6"
          strokeWidth={1}
          strokeDasharray="4 2"
        />
      )}
    </svg>
  );
}
