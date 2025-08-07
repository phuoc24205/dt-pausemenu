import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import DraggableItem from './DraggableItem';
import type { Item } from '../../interface/Upgarage';

interface Props {
  id: string;
  items: string[]; // danh sách id item trong container này
  itemData: Record<string, Item>; // toàn bộ dữ liệu để truyền xuống DraggableItem
}

const DroppableContainer: React.FC<Props> = ({ id, items, itemData }) => {
  const { setNodeRef } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      className={`flex flex-wrap content-start gap-[0.4375rem] customsrollbar w-full h-full ${id == 'curitem' ? 'overflow-hidden' : 'overflow-x-auto'}`}
    >
      {items.map((itemId) => (
        <DraggableItem
          key={itemId}
          id={itemId}
          containerId={id}
          items={itemData}
        />
      ))}
    </div>
  );
};

export default DroppableContainer;
