import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable';
import type { Block, DiagramShape } from '../types';
import { HeadingBlock } from './blocks/HeadingBlock';
import { SubHeadingBlock } from './blocks/SubHeadingBlock';
import { TextBlock } from './blocks/TextBlock';
import { TableBlock } from './blocks/TableBlock';
import { DiagramBlock } from './blocks/DiagramBlock';

interface Props {
  question: string;
  blocks: Block[];
  onBlocksChange: (blocks: Block[]) => void;
}

export function AnswerCanvas({ question, blocks, onBlocksChange }: Props) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIdx = blocks.findIndex((b) => b.id === active.id);
    const newIdx = blocks.findIndex((b) => b.id === over.id);
    onBlocksChange(arrayMove(blocks, oldIdx, newIdx));
  };

  const updateContent = (id: string, content: string) => {
    onBlocksChange(blocks.map((b) => (b.id === id ? { ...b, content } : b)));
  };

  const updateTableData = (id: string, tableData: string[][]) => {
    onBlocksChange(blocks.map((b) => (b.id === id ? { ...b, tableData } : b)));
  };

  const updateShapes = (id: string, shapes: DiagramShape[]) => {
    onBlocksChange(blocks.map((b) => (b.id === id ? { ...b, shapes } : b)));
  };

  const updateDiagramHeight = (id: string, diagramHeight: number) => {
    onBlocksChange(blocks.map((b) => (b.id === id ? { ...b, diagramHeight } : b)));
  };

  const deleteBlock = (id: string) => {
    onBlocksChange(blocks.filter((b) => b.id !== id));
  };

  const copyBlock = (id: string) => {
    const target = blocks.find((b) => b.id === id);
    if (!target) return;
    const copy: Block = {
      ...target,
      id: `block-${Date.now()}`,
      shapes: target.shapes
        ? target.shapes.map((s) => ({ ...s, id: `shape-${Date.now()}-${Math.random()}` }))
        : undefined,
      tableData: target.tableData ? target.tableData.map((row) => [...row]) : undefined,
    };
    const idx = blocks.findIndex((b) => b.id === id);
    const next = [...blocks];
    next.splice(idx + 1, 0, copy);
    onBlocksChange(next);
  };

  // 순서에 따른 목차/소목차 번호 계산
  let headingCount = 0;
  let subCount = 0;

  return (
    <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
      {/* 문제 표시 */}
      <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6">
        <p className="text-xs font-semibold text-gray-400 mb-1">문제</p>
        <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{question}</p>
      </div>

      {/* 블록 목록 */}
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={blocks.map((b) => b.id)} strategy={verticalListSortingStrategy}>
          {blocks.map((block, index) => {
            if (block.type === 'heading') {
              headingCount++;
              subCount = 0;
              return (
                <HeadingBlock
                  key={block.id}
                  block={block}
                  index={index}
                  headingIndex={headingCount}
                  onChange={updateContent}
                  onDelete={deleteBlock}
                  onCopy={copyBlock}
                />
              );
            }
            if (block.type === 'subheading') {
              subCount++;
              return (
                <SubHeadingBlock
                  key={block.id}
                  block={block}
                  index={index}
                  subIndex={subCount}
                  onChange={updateContent}
                  onDelete={deleteBlock}
                  onCopy={copyBlock}
                />
              );
            }
            if (block.type === 'text') {
              return (
                <TextBlock
                  key={block.id}
                  block={block}
                  onChange={updateContent}
                  onDelete={deleteBlock}
                  onCopy={copyBlock}
                />
              );
            }
            if (block.type === 'table') {
              return (
                <TableBlock
                  key={block.id}
                  block={block}
                  onChange={updateTableData}
                  onDelete={deleteBlock}
                  onCopy={copyBlock}
                />
              );
            }
            if (block.type === 'diagram') {
              return (
                <DiagramBlock
                  key={block.id}
                  block={block}
                  onShapesChange={updateShapes}
                  onHeightChange={updateDiagramHeight}
                  onDelete={deleteBlock}
                  onCopy={copyBlock}
                />
              );
            }
            return null;
          })}
        </SortableContext>
      </DndContext>

      {blocks.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-gray-300">
          <p className="text-4xl mb-3">📄</p>
          <p className="text-sm">왼쪽에서 블록을 추가하세요</p>
        </div>
      )}
    </div>
  );
}
