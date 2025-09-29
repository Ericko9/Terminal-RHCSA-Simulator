import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Terminal, Lock } from 'lucide-react';

interface HistoryEntry {
  type: 'command' | 'output' | 'error';
  content: string;
  timestamp: number;
}

interface TerminalWindowProps {
  terminalName: string;
  isActive: boolean;
  history: HistoryEntry[];
  currentPrompt: string;
  onCommand: (command: string) => void;
  disabled?: boolean;
}

export const TerminalWindow: React.FC<TerminalWindowProps> = ({
  terminalName,
  isActive,
  history,
  currentPrompt,
  onCommand,
  disabled = false
}) => {
  const [currentInput, setCurrentInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const historyRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when history updates
  useEffect(() => {
    if (historyRef.current) {
      historyRef.current.scrollTop = historyRef.current.scrollHeight;
    }
  }, [history]);

  // Auto-focus input when terminal becomes active
  useEffect(() => {
    if (isActive && !disabled && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isActive, disabled]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentInput.trim() && !disabled) {
      onCommand(currentInput);
      setCurrentInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Prevent input if disabled
    if (disabled && e.key !== 'Tab') {
      e.preventDefault();
    }
  };

  const renderHistoryEntry = (entry: HistoryEntry, index: number) => {
    switch (entry.type) {
      case 'command':
        return (
          <div key={index} className="text-foreground font-mono text-sm">
            {entry.content}
          </div>
        );
      case 'output':
        return (
          <div key={index} className="text-muted-foreground font-mono text-sm whitespace-pre-line">
            {entry.content}
          </div>
        );
      case 'error':
        return (
          <div key={index} className="text-destructive font-mono text-sm bg-destructive/10 p-2 rounded border-l-2 border-destructive">
            {entry.content}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <Card className={`transition-all duration-200 ${
      isActive && !disabled 
        ? 'border-primary shadow-lg shadow-primary/20 bg-card' 
        : disabled
        ? 'border-muted bg-muted/30 opacity-60'
        : 'border-border bg-card/80'
    }`}>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-mono flex items-center gap-2">
            <Terminal className="h-5 w-5" />
            {terminalName}
          </CardTitle>
          <div className="flex items-center gap-2">
            {disabled && (
              <Badge variant="secondary" className="text-xs">
                <Lock className="h-3 w-3 mr-1" />
                Inactive
              </Badge>
            )}
            {isActive && !disabled && (
              <Badge variant="default" className="text-xs">
                Active
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-0">
        <div className="bg-black/80 dark:bg-black/90 text-green-400 dark:text-green-300 min-h-[400px] max-h-[600px] flex flex-col">
          {/* Terminal History */}
          <div 
            ref={historyRef}
            className="flex-1 overflow-y-auto p-4 space-y-1 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-muted"
          >
            {history.length === 0 && (
              <div className="text-muted-foreground/50 font-mono text-sm">
                Terminal ready. Type commands below...
              </div>
            )}
            {history.map(renderHistoryEntry)}
          </div>
          
          {/* Current Command Line */}
          <div className="border-t border-border/20 p-4">
            <form onSubmit={handleSubmit} className="flex items-center gap-0">
              <span className="font-mono text-sm text-green-400 dark:text-green-300 whitespace-pre">
                {currentPrompt}{' '}
              </span>
              <input
                ref={inputRef}
                type="text"
                value={currentInput}
                onChange={(e) => setCurrentInput(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={disabled}
                className={`flex-1 bg-transparent border-none outline-none font-mono text-sm text-green-400 dark:text-green-300 placeholder-green-400/50 dark:placeholder-green-300/50 ${
                  disabled ? 'cursor-not-allowed' : 'cursor-text'
                }`}
                placeholder={disabled ? "Terminal inactive..." : "Type your command..."}
                autoComplete="off"
                spellCheck={false}
              />
            </form>
            
            {/* Input Instructions */}
            <div className="mt-2 text-xs text-muted-foreground/60 font-mono">
              {disabled ? (
                <span className="flex items-center gap-1">
                  <Lock className="h-3 w-3" />
                  This terminal is not active for the current step
                </span>
              ) : (
                "Press Enter to execute command"
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};