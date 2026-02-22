import { useState, useRef, useEffect } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Block } from '../../types';

interface Props {
  block: Block;
  index: number;
  subIndex: number; // 소목차 전체 순서 (1-based)
  onChange: (id: string, content: string) => void;
  onDelete: (id: string) => void;
  onCopy: (id: string) => void;
}

const KO_CHARS = ['가', '나', '다', '라', '마', '바', '사', '아', '자', '차'];

export function SubHeadingBlock({ block, subIndex, onChange, onDelete, onCopy }: Props) {
  const [editing, setEditing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: block.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  useEffect(() => {
    if (editing) inputRef.current?.focus();
  }, [editing]);

  const label = KO_CHARS[subIndex - 1] ?? `${subIndex}`;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="group relative bg-white border border-gray-200 rounded-lg mb-2 ml-4"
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
      <div className="absolute right-2 top-2 hidden group-hover:flex gap-1">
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

      {/* 내용 */}
      <div className="pl-8 pr-20 py-2" onClick={() => setEditing(true)}>
        {editing ? (
          <input
            ref={inputRef}
            value={block.content}
            onChange={(e) => onChange(block.id, e.target.value)}
            onBlur={() => setEditing(false)}
            onKeyDown={(e) => e.key === 'Enter' && setEditing(false)}
            className="w-full text-base font-semibold text-gray-700 outline-none bg-transparent border-b border-blue-300"
          />
        ) : (
          <p className="text-base font-semibold text-gray-700 cursor-text">
            <span className="mr-2 text-indigo-400">{label}.</span>
            {block.content || (
              <span className="text-gray-300 font-normal">소목차 제목 입력...</span>
            )}
          </p>
        )}
      </div>
    </div>
  );
}
