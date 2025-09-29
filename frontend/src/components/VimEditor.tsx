import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

interface VimEditorProps {
  filePath: string;
  initialContent: string;
  expectedContent: string;
  onSave: (content: string) => void;
  onExit: () => void;
  errorMessage?: string;
}

type VimMode = 'normal' | 'insert';

export const VimEditor: React.FC<VimEditorProps> = ({
  filePath,
  initialContent,
  expectedContent,
  onSave,
  onExit,
  errorMessage
}) => {
  const [mode, setMode] = useState<VimMode>('normal');
  const [content, setContent] = useState(initialContent);
  const [cursorPosition, setCursorPosition] = useState(0);
  const [commandBuffer, setCommandBuffer] = useState('');
  const [showError, setShowError] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (errorMessage) {
      setShowError(true);
      const timer = setTimeout(() => setShowError(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [errorMessage]);

  useEffect(() => {
    // Focus the textarea when component mounts or mode changes
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [mode]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (mode === 'normal') {
      switch (e.key) {
        case 'i':
          e.preventDefault();
          setMode('insert');
          break;
        case 'a':
          e.preventDefault();
          setMode('insert');
          setCursorPosition(cursorPosition + 1);
          break;
        case ':':
          e.preventDefault();
          setCommandBuffer(':');
          break;
        default:
          if (commandBuffer.startsWith(':')) {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleCommand(commandBuffer);
              setCommandBuffer('');
            } else if (e.key === 'Escape') {
              e.preventDefault();
              setCommandBuffer('');
            } else if (e.key === 'Backspace') {
              e.preventDefault();
              setCommandBuffer(commandBuffer.slice(0, -1));
            } else if (e.key.length === 1) {
              e.preventDefault();
              setCommandBuffer(commandBuffer + e.key);
            }
          }
          break;
      }
    } else if (mode === 'insert') {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMode('normal');
      }
      // For insert mode, let normal text input happen
    }
  };

  const handleCommand = (command: string) => {
    if (command === ':wq') {
      // Save and quit
      onSave(content);
    } else if (command === ':q!') {
      // Quit without saving
      onExit();
    } else if (command === ':w') {
      // Save only
      onSave(content);
      setMode('normal');
    } else if (command === ':q') {
      // Quit (should check for unsaved changes)
      onExit();
    }
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (mode === 'insert') {
      setContent(e.target.value);
      setCursorPosition(e.target.selectionStart || 0);
    }
  };

  const getStatusBarContent = () => {
    if (showError && errorMessage) {
      return `ERROR: ${errorMessage}`;
    }
    if (commandBuffer) {
      return commandBuffer;
    }
    if (mode === 'insert') {
      return '-- INSERT --';
    }
    return `"${filePath}" ${content.split('\n').length}L, ${content.length}C`;
  };

  const getStatusBarColor = () => {
    if (showError && errorMessage) {
      return 'bg-destructive text-destructive-foreground';
    }
    if (mode === 'insert') {
      return 'bg-blue-600 text-white';
    }
    return 'bg-muted text-muted-foreground';
  };

  return (
    <Card className="w-full h-full max-h-[600px] bg-black text-green-400 font-mono overflow-hidden">
      {/* Vim Title Bar */}
      <div className="bg-gray-800 text-white px-4 py-2 border-b border-gray-600">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-green-600 text-white border-green-600">
              VIM
            </Badge>
            <span className="text-sm">{filePath}</span>
          </div>
          <div className="text-xs text-gray-400">
            Press 'i' for INSERT mode, 'Esc' for NORMAL mode, ':wq' to save and quit
          </div>
        </div>
      </div>

      <CardContent className="p-0 h-[500px] flex flex-col">
        {/* Line Numbers and Content */}
        <div className="flex-1 flex overflow-hidden">
          {/* Line Numbers */}
          <div className="bg-gray-900 text-gray-500 px-2 py-2 text-sm border-r border-gray-600 min-w-[50px]">
            {content.split('\n').map((_, index) => (
              <div key={index} className="leading-6 text-right">
                {index + 1}
              </div>
            ))}
          </div>

          {/* Editor Content */}
          <div className="flex-1 relative">
            <textarea
              ref={textareaRef}
              value={content}
              onChange={handleContentChange}
              onKeyDown={handleKeyDown}
              className="w-full h-full bg-transparent text-green-400 p-2 resize-none outline-none leading-6 font-mono"
              readOnly={mode === 'normal'}
              spellCheck={false}
              style={{
                caretColor: mode === 'insert' ? 'white' : 'transparent'
              }}
            />
            {mode === 'normal' && (
              <div 
                className="absolute bg-white w-2 h-6 pointer-events-none"
                style={{
                  left: `${8 + (cursorPosition % (content.split('\n')[Math.floor(cursorPosition / 80)] || '').length) * 8.4}px`,
                  top: `${8 + Math.floor(cursorPosition / 80) * 24}px`
                }}
              />
            )}
          </div>
        </div>

        {/* Status Bar */}
        <div className={`px-4 py-1 text-sm border-t border-gray-600 ${getStatusBarColor()}`}>
          {getStatusBarContent()}
        </div>
      </CardContent>
    </Card>
  );
};