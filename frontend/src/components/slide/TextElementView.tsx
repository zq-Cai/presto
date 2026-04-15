import React from 'react';
import type { TextElement } from '../../types/store';

interface Props {
  element: TextElement;
}

const TextElementView = ({ element }: Props): React.ReactElement => (
  <div
    style={{
      width: '100%',
      height: '100%',
      fontSize: `${element.fontSize}em`,
      color: element.colour,
      fontFamily: element.fontFamily,
      textAlign: 'left',
      verticalAlign: 'top',
      overflow: 'auto',
      wordBreak: 'break-word',
      padding: '4px',
      boxSizing: 'border-box',
    }}
  >
    {element.content}
  </div>
);

export default TextElementView;
