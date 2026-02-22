import { useState, useRef } from 'react';
import type { DiagramShape } from '../../types';

interface Props {
  shape: DiagramShape;
  selected: boolean;
  onSelect: (id: string) => void;
  onMove: (id: string, dx: number, dy: number) => void;
  onResize: (id: string, width: number, height: number) => void;
  onTextChange: (id: string, text: string) => void;
}

export function ShapeItem({ shape, selected, onSelect, onMove, onResize, onTextChange }: Props) {
  const [editing, setEditing] = useState(false);
  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const resizeStart = useRef<{ x: number; y: number; w: number; h: number } | null>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect(shape.id);
    dragStart.current = { x: e.clientX, y: e.clientY };

    const onMouseMove = (me: MouseEvent) => {
      if (!dragStart.current) return;
      const dx = me.clientX - dragStart.current.x;
      const dy = me.clientY - dragStart.current.y;
      dragStart.current = { x: me.clientX, y: me.clientY };
      onMove(shape.id, dx, dy);
    };

    const onMouseUp = () => {
      dragStart.current = null;
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  const handleResizeMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    resizeStart.current = { x: e.clientX, y: e.clientY, w: shape.width, h: shape.height };

    const onMouseMove = (me: MouseEvent) => {
      if (!resizeStart.current) return;
      const dw = me.clientX - resizeStart.current.x;
      const dh = me.clientY - resizeStart.current.y;
      onResize(
        shape.id,
        Math.max(20, resizeStart.current.w + dw),
        Math.max(20, resizeStart.current.h + dh)
      );
    };

    const onMouseUp = () => {
      resizeStart.current = null;
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  const renderShape = () => {
    const { type, width: w, height: h } = shape;
    const commonProps = {
      fill: 'white',
      stroke: selected ? '#3b82f6' : '#374151',
      strokeWidth: selected ? 2 : 1.5,
    };

    switch (type) {
      case 'rect':
      case 'wide-rect':
        return <rect x={0} y={0} width={w} height={h} rx={2} {...commonProps} />;
      case 'square':
        return <rect x={0} y={0} width={w} height={w} rx={2} {...commonProps} />;
      case 'diamond': {
        const cx = w / 2,
          cy = h / 2;
        return <polygon points={`${cx},0 ${w},${cy} ${cx},${h} 0,${cy}`} {...commonProps} />;
      }
      case 'circle':
        return (
          <ellipse
            cx={w / 2}
            cy={h / 2}
            rx={Math.min(w, h) / 2}
            ry={Math.min(w, h) / 2}
            {...commonProps}
          />
        );
      case 'ellipse':
        return <ellipse cx={w / 2} cy={h / 2} rx={w / 2} ry={h / 2} {...commonProps} />;
      case 'triangle':
        return <polygon points={`${w / 2},0 ${w},${h} 0,${h}`} {...commonProps} />;
      case 'line':
        return (
          <line
            x1={0}
            y1={h / 2}
            x2={w}
            y2={h / 2}
            stroke={selected ? '#3b82f6' : '#374151'}
            strokeWidth={selected ? 2 : 1.5}
          />
        );
      case 'arrow':
        return (
          <g>
            <defs>
              <marker
                id={`arrow-${shape.id}`}
                markerWidth="8"
                markerHeight="8"
                refX="6"
                refY="3"
                orient="auto"
              >
                <path d="M0,0 L0,6 L8,3 z" fill={selected ? '#3b82f6' : '#374151'} />
              </marker>
            </defs>
            <line
              x1={0}
              y1={h / 2}
              x2={w}
              y2={h / 2}
              stroke={selected ? '#3b82f6' : '#374151'}
              strokeWidth={selected ? 2 : 1.5}
              markerEnd={`url(#arrow-${shape.id})`}
            />
          </g>
        );
      case 'dashed-line':
        return (
          <line
            x1={0}
            y1={h / 2}
            x2={w}
            y2={h / 2}
            stroke={selected ? '#3b82f6' : '#374151'}
            strokeWidth={selected ? 2 : 1.5}
            strokeDasharray="6 4"
          />
        );
      default:
        return null;
    }
  };

  const isLine = ['line', 'arrow', 'dashed-line'].includes(shape.type);
  const svgHeight = isLine ? Math.max(shape.height, 20) : shape.height;

  return (
    <g
      transform={`translate(${shape.x}, ${shape.y})`}
      onMouseDown={handleMouseDown}
      onDoubleClick={(e) => {
        e.stopPropagation();
        setEditing(true);
      }}
      style={{ cursor: 'move' }}
    >
      <svg width={shape.width} height={svgHeight} overflow="visible">
        {renderShape()}

        {/* 텍스트 */}
        {!isLine && shape.text && (
          <text
            x={shape.width / 2}
            y={shape.height / 2}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="12"
            fill="#1f2937"
            style={{ pointerEvents: 'none', userSelect: 'none' }}
          >
            {shape.text}
          </text>
        )}

        {/* 편집 중 input */}
        {editing && (
          <foreignObject x={2} y={shape.height / 2 - 12} width={shape.width - 4} height={24}>
            <input
              autoFocus
              defaultValue={shape.text}
              onBlur={(e) => {
                onTextChange(shape.id, e.target.value);
                setEditing(false);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  onTextChange(shape.id, (e.target as HTMLInputElement).value);
                  setEditing(false);
                }
                e.stopPropagation();
              }}
              style={{
                width: '100%',
                fontSize: '12px',
                textAlign: 'center',
                border: '1px solid #3b82f6',
                outline: 'none',
                background: 'white',
              }}
            />
          </foreignObject>
        )}

        {/* 리사이즈 핸들 */}
        {selected && !isLine && (
          <rect
            x={shape.width - 6}
            y={shape.height - 6}
            width={8}
            height={8}
            fill="#3b82f6"
            style={{ cursor: 'se-resize' }}
            onMouseDown={handleResizeMouseDown}
          />
        )}
      </svg>
    </g>
  );
}
