import React from 'react';
import type { SlideElement as SlideElementType } from '../../types/store';
import TextElementView from './TextElementView';
import ImageElementView from './ImageElementView';
import VideoElementView from './VideoElementView';
import CodeElementView from './CodeElementView';

interface Props {
  element: SlideElementType;
  isPreview: boolean;
  onDoubleClick: (el: SlideElementType) => void;
  onDelete: (id: string) => void;
}

const renderContent = (element: SlideElementType): React.ReactElement => {
  switch (element.type) {
  case 'text':
    return <TextElementView element={element} />;
  case 'image':
    return <ImageElementView element={element} />;
  case 'video':
    return <VideoElementView element={element} />;
  case 'code':
    return <CodeElementView element={element} />;
  }
};

const SlideElement = ({ element, isPreview, onDoubleClick, onDelete }: Props): React.ReactElement => {
  const handleContextMenu = (e: React.MouseEvent): void => {
    e.preventDefault();
    if (!isPreview) {
      onDelete(element.id);
    }
  };

  const handleDoubleClick = (): void => {
    if (!isPreview) {
      onDoubleClick(element);
    }
  };

  return (
    <div
      style={{
        position: 'absolute',
        left: `${element.x}%`,
        top: `${element.y}%`,
        width: `${element.width}%`,
        height: `${element.height}%`,
        zIndex: element.zIndex,
        boxSizing: 'border-box',
        border: isPreview ? 'none' : '1px solid #ccc',
        overflow: 'hidden',
        cursor: isPreview ? 'default' : 'pointer',
      }}
      onContextMenu={handleContextMenu}
      onDoubleClick={handleDoubleClick}
      role={isPreview ? undefined : 'button'}
      tabIndex={isPreview ? undefined : 0}
      aria-label={isPreview ? undefined : `${element.type} element, double-click to edit, right-click to delete`}
    >
      {renderContent(element)}
    </div>
  );
};

export default SlideElement;
