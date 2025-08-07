import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import type { Item } from '../../interface/Upgarage';

interface Props {
  id: string;
  containerId: string;
  items: Record<string, Item>;
}

const DraggableItem: React.FC<Props> = ({ id, containerId, items }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id });

  const isCurItem = containerId === 'curitem';

  const item = items[id];
  if (!item) return null;

  // const imagePath = `/img/items/${item.name}.png`; 

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`
        w-[10.375rem] h-[10.375rem] text-center flex items-center justify-center 
        ${!isCurItem ? 'button-big' : ''}
      `}
      style={{
        position: isDragging ? 'absolute' : 'relative',
        transform: transform ? `translate(${transform.x}px, ${transform.y}px)` : undefined,
        zIndex: isDragging ? 999 : 'auto',
      }}
    >
      <div className={`text-white text-[0.83988rem] font-medium absolute bottom-2 ${isDragging && isCurItem || isCurItem ? 'hidden' : ''}`}>{item.label}</div>
      <div className={`text-white text-[0.83988rem] font-medium absolute top-1 right-1 ${isDragging && isCurItem || isCurItem ? 'hidden' : ''}`}>{item.metadata.upgrade ? 'PHÔI' : 'VẬT PHẨM'}</div>
      <img src={`nui://ox_inventory/web/images/${item.name}.png`} onError={(e) => {(e.target as HTMLImageElement).src = './img/noimg.png';}} className="w-[6.225rem] h-[6.225rem]" />
    </div>
  );
};

export default DraggableItem;

