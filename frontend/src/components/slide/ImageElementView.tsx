import React from 'react';
import type { ImageElement } from '../../types/store';

interface Props {
  element: ImageElement;
}

const ImageElementView = ({ element }: Props): React.ReactElement => (
  <img
    src={element.src}
    alt={element.alt}
    style={{
      width: '100%',
      height: '100%',
      objectFit: 'contain',
      display: 'block',
      margin: '0 auto',
    }}
  />
);

export default ImageElementView;
