import { useRef, useEffect } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Block } from '../../types';

interface Props {
  block: Block;
  onChange: (id: string, content: string) => void;
  onDelete: (id: string) => void;
  onCopy: (id: string) => void;
}

export function TextBlock({ block, onChange, onDelete, onCopy }: Props) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: block.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  // textarea 높이 자동 조절
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }, [block.content]);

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
        className="absolute left-0 top-0 bottom-0 w-6 flex items-center justify-center cursor-grab text-gray-300 hover:text-gray-500 select-none"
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

      <div className="pl-8 pr-20 py-2">
        <textarea
          ref={textareaRef}
          value={block.content}
          onChange={(e) => onChange(block.id, e.target.value)}
          placeholder="본문 텍스트 입력..."
          rows={2}
          className="w-full text-sm text-gray-700 resize-none overflow-hidden outline-none bg-transparent leading-relaxed"
        />
      </div>
    </div>
  );
}
