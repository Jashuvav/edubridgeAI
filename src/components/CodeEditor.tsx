import React, { useState, useEffect } from 'react';
import '../styles/code-editor.css';

interface CodeEditorProps {
  initialCode: string;
  language?: string;
  onChange?: (code: string) => void;
  onRun?: () => void;
  readOnly?: boolean;
  minHeight?: string;
  maxHeight?: string;
  showLineNumbers?: boolean;
  theme?: 'dark' | 'light';
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  initialCode,
  language = 'javascript',
  onChange,
  onRun,
  readOnly = false,
  minHeight = '300px',
  maxHeight = '600px',
  showLineNumbers = true,
  theme = 'dark',
}) => {
  const [code, setCode] = useState(initialCode);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    setCode(initialCode);
  }, [initialCode]);

  const handleCodeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newCode = e.target.value;
    setCode(newCode);
    onChange?.(newCode);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const textarea = e.currentTarget;
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;

      // Insert tab at cursor position or for selected text
      const newCode = code.substring(0, start) + '  ' + code.substring(end);
      setCode(newCode);
      onChange?.(newCode);

      // Move cursor to the right position after tab insertion
      setTimeout(() => {
        textarea.selectionStart = start + 2;
        textarea.selectionEnd = start + 2;
      }, 0);
    }
  };

  return (
    <div className={`code-editor ${theme === 'light' ? 'light-theme' : ''}`}>
      <div className="code-editor-header">
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium">
            {language.toUpperCase()}
          </span>
          {readOnly && (
            <span className="px-2 py-1 bg-gray-500/10 text-gray-500 rounded text-xs">
              Read Only
            </span>
          )}
        </div>
        
        {onRun && (
          <button
            className="px-3 py-1 bg-primary hover:bg-primary/90 text-white rounded-md text-sm font-medium"
            onClick={onRun}
          >
            Run
          </button>
        )}
      </div>
      
      <div 
        className="code-editor-content relative"
        style={{ minHeight, maxHeight }}
      >
        {showLineNumbers && (
          <div className="absolute left-0 top-0 bottom-0 w-12 bg-[#282a36] text-gray-500 text-right pr-2 pt-2 select-none">
            {code.split('\n').map((_, i) => (
              <div key={i} className="leading-6 text-xs">
                {i + 1}
              </div>
            ))}
          </div>
        )}
        
        <textarea
          value={code}
          onChange={handleCodeChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`w-full h-full bg-transparent resize-none outline-none p-2 leading-6 font-mono text-sm ${
            showLineNumbers ? 'pl-14' : ''
          }`}
          spellCheck="false"
          autoCapitalize="none"
          autoComplete="off"
          autoCorrect="off"
          readOnly={readOnly}
        />
      </div>
    </div>
  );
};

export default CodeEditor;
