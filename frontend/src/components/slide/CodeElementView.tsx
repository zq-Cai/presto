import React from 'react';
import type { CodeElement } from '../../types/store';
import { highlightCode } from '../../utils/codeHighlight';
import 'prismjs/themes/prism-tomorrow.css';

interface Props {
  element: CodeElement;
}

const CodeElementView = ({ element }: Props): React.ReactElement => {
  const highlighted = highlightCode(element.content, element.language);

  return (
    <pre
      style={{
        width: '100%',
        height: '100%',
        margin: 0,
        padding: '4px',
        boxSizing: 'border-box',
        fontSize: `${element.fontSize}em`,
        fontFamily: 'monospace',
        whiteSpace: 'pre',
        overflow: 'auto',
        background: 'transparent',
      }}
    >
      <code
        className={`language-${element.language}`}
        dangerouslySetInnerHTML={{ __html: highlighted }}
      />
    </pre>
  );
};

export default CodeElementView;
