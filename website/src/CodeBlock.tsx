import React from 'react';
import { Controlled as CodeMirror } from 'react-codemirror2';
import 'codemirror/lib/codemirror.css';
import 'codemirror/mode/javascript/javascript';
import 'codemirror/mode/jsx/jsx';
import 'codemirror/theme/material.css';

import './CodeBlock.css';

const CodeBlock = ({ value }: any) => {
  // Determine if the code contains JSX
  const hasJSX = typeof value === 'string' && value.includes('<') && value.includes('>');
  const mode = hasJSX ? 'jsx' : 'javascript';

  return (
    <div className="CodeBlock">
      <CodeMirror
        value={value || ''}
        options={{
          mode,
          theme: 'material',
          lineNumbers: false,
          readOnly: true,
          lineWrapping: true,
        }}
        onBeforeChange={() => {
          // Read-only, so do nothing
        }}
      />
    </div>
  );
};

export default CodeBlock;
