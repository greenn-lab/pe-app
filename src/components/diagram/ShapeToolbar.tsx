import type { ShapeType } from '../../types';
import { SHAPE_META } from '../../constants/blocks';

interface Props {
  activeTool: ShapeType | 'select';
  onSelect: (tool: ShapeType | 'select') => void;
}

const TOOLS: (ShapeType | 'select')[] = [
  'select',
  'rect',
  'wide-rect',
  'square',
  'diamond',
  'circle',
  'ellipse',
  'triangle',
  'line',
  'arrow',
  'dashed-line',
];

const TOOL_LABEL: Record<string, string> = {
  select: '커서',
  ...Object.fromEntries(Object.entries(SHAPE_META).map(([k, v]) => [k, v.label])),
};

export function ShapeToolbar({ activeTool, onSelect }: Props) {
  return (
    <div className="flex flex-wrap gap-1 p-2 bg-gray-50 border-b border-gray-200">
      {TOOLS.map((tool) => (
        <button
          key={tool}
          onClick={() => onSelect(tool)}
          className={`text-xs px-2 py-1 rounded border cursor-pointer transition-colors ${
            activeTool === tool
              ? 'bg-blue-500 text-white border-blue-500'
              : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-100'
          }`}
        >
          {TOOL_LABEL[tool]}
        </button>
      ))}
    </div>
  );
}
