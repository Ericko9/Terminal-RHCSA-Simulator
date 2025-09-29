import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { ThemeToggle } from './ThemeToggle';
import { TerminalWindow } from './TerminalWindow';
import { VimEditor } from './VimEditor';
import { ArrowLeft, Clock, CheckCircle, XCircle, Terminal, Lightbulb } from 'lucide-react';
import { apiService, Scenario } from '../services/api';
import type { Step } from '../data/mockData';

interface TerminalHistory {
  terminal: string;
  entries: Array<{
    type: 'command' | 'output' | 'error';
    content: string;
    timestamp: number;
  }>;
}

interface SessionState {
  currentStepIndex: number;
  subStepIndex: number; // For MULTI_INPUT sequences
  terminalHistory: { [terminal: string]: TerminalHistory['entries'] };
  currentPrompt: { [terminal: string]: string };
  score: number;
  correctAnswers: number;
  startTime: number;
  timeRemaining?: number;
  isComplete: boolean;
  isInEditor: boolean;
}

export const TerminalSimulator: React.FC = () => {
  const { mode, scenarioId } = useParams<{ mode: string; scenarioId: string }>();
  const navigate = useNavigate();

  const [scenario, setScenario] = useState<Scenario | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isTestMode = mode === 'test';
  const isLearningMode = mode === 'learning';

  // Timer ref for test mode
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Fetch scenario from API
  useEffect(() => {
    const fetchScenario = async () => {
      if (!scenarioId) return;

      try {
        setLoading(true);
        const data = await apiService.getScenarioById(scenarioId);
        setScenario(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch scenario');
        console.error('Error fetching scenario:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchScenario();
  }, [scenarioId]);

  const [sessionState, setSessionState] = useState<SessionState>(() => ({
    currentStepIndex: 0,
    subStepIndex: 0,
    terminalHistory: {},
    currentPrompt: {},
    score: 0,
    correctAnswers: 0,
    startTime: Date.now(),
    timeRemaining: undefined,
    isComplete: false,
    isInEditor: false
  }));

  const [showHint, setShowHint] = useState(false);
  const [activeTerminal, setActiveTerminal] = useState<string>('');
  const [editorErrorMessage, setEditorErrorMessage] = useState<string>('');

  // Initialize session
  useEffect(() => {
    if (!scenario) return;

    // Initialize terminal history and prompts
    const initialHistory: { [terminal: string]: TerminalHistory['entries'] } = {};
    const initialPrompts: { [terminal: string]: string } = {};

    scenario.terminals.forEach(terminal => {
      initialHistory[terminal] = [];
      if (scenario.environmentType === 'system-console') {
        initialPrompts[terminal] = `Console> `;
      } else {
        initialPrompts[terminal] = `[student@${terminal} ~]$`;
      }
    });

    setActiveTerminal(scenario.terminals[0]);
    setSessionState(prev => ({
      ...prev,
      terminalHistory: initialHistory,
      currentPrompt: initialPrompts,
      timeRemaining: isTestMode ? (scenario.timeLimit || 30) * 60 : undefined
    }));
  }, [scenario, isTestMode]);

  // Timer for test mode
  useEffect(() => {
    if (isTestMode && scenario && sessionState.timeRemaining !== undefined && !sessionState.isComplete) {
      timerRef.current = setInterval(() => {
        setSessionState(prev => {
          if (prev.timeRemaining && prev.timeRemaining > 0) {
            return { ...prev, timeRemaining: prev.timeRemaining - 1 };
          } else {
            // Time's up - redirect to results
            navigate(`/results/${mode}/${scenarioId}`, {
              state: {
                ...prev,
                timeRemaining: 0,
                isComplete: true
              }
            });
            return prev;
          }
        });
      }, 1000);

      return () => {
        if (timerRef.current) {
          clearInterval(timerRef.current);
        }
      };
    }
  }, [isTestMode, scenario, sessionState.timeRemaining, sessionState.isComplete, navigate, mode, scenarioId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Terminal className="h-16 w-16 mx-auto mb-4 animate-pulse text-primary" />
          <h2 className="text-2xl font-mono mb-2">Loading Scenario...</h2>
          <p className="text-muted-foreground">Please wait while we prepare your terminal environment</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center max-w-md">
          <XCircle className="h-16 w-16 mx-auto mb-4 text-destructive" />
          <h2 className="text-2xl font-mono mb-2">Scenario Not Found</h2>
          <p className="text-muted-foreground mb-4">{error}</p>
          <Button onClick={() => navigate(`/scenarios/${mode}`)} variant="outline">
            Back to Scenarios
          </Button>
        </div>
      </div>
    );
  }

  if (!scenario) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center max-w-md">
          <XCircle className="h-16 w-16 mx-auto mb-4 text-destructive" />
          <h2 className="text-2xl font-mono mb-2">Scenario Not Found</h2>
          <p className="text-muted-foreground mb-4">The requested scenario could not be found.</p>
          <Button onClick={() => navigate(`/scenarios/${mode}`)} variant="outline">
            Back to Scenarios
          </Button>
        </div>
      </div>
    );
  }

  const currentStep = scenario.steps[sessionState.currentStepIndex];
  const progressPercentage = ((sessionState.currentStepIndex) / scenario.steps.length) * 100;

  const handleCommand = (terminal: string, command: string) => {
    const trimmedCommand = command.trim();

    if (currentStep.interactionType === 'STANDARD_CLI') {
      handleStandardCommand(terminal, trimmedCommand);
    } else if (currentStep.interactionType === 'MULTI_INPUT') {
      handleMultiInputCommand(terminal, trimmedCommand);
    } else if (currentStep.interactionType === 'EDITOR') {
      handleEditorCommand(terminal, trimmedCommand);
    }
  };

  const handleStandardCommand = (terminal: string, command: string) => {
    // Add command to history
    addToHistory(terminal, 'command', `${sessionState.currentPrompt[terminal]} ${command}`);

    const expectedInput = currentStep.expectedInputs[0];
    const isCorrect = command === expectedInput.input;

    if (isCorrect) {
      // Correct command - add response and move to next step
      addToHistory(terminal, 'output', expectedInput.response);

      // Update prompt if nextPromptConfig is provided
      if (currentStep.nextPromptConfig) {
        updatePrompt(terminal, currentStep.nextPromptConfig);
      }

      proceedToNextStep();
    } else {
      // Wrong command - show error
      addToHistory(terminal, 'error', currentStep.responses.error);

      // Show hint in learning mode
      if (isLearningMode) {
        addToHistory(terminal, 'output', `Hint: ${currentStep.responses.hint}`);
      }
    }
  };

  const handleMultiInputCommand = (terminal: string, command: string) => {
    const currentExpectedInput = currentStep.expectedInputs[sessionState.subStepIndex];

    // Add command to history (mask password if needed)
    const displayCommand = currentExpectedInput.isPassword
      ? `${sessionState.currentPrompt[terminal]} ${'*'.repeat(command.length)}`
      : `${sessionState.currentPrompt[terminal]} ${command}`;

    addToHistory(terminal, 'command', displayCommand);

    const isCorrect = command === currentExpectedInput.input;

    if (isCorrect) {
      // Correct input - add response
      addToHistory(terminal, 'output', currentExpectedInput.response);

      // Check if this is the last input in the sequence
      if (sessionState.subStepIndex + 1 >= currentStep.expectedInputs.length) {
        // Sequence complete - update prompt if needed and move to next step
        if (currentStep.nextPromptConfig) {
          updatePrompt(terminal, currentStep.nextPromptConfig);
        }

        setSessionState(prev => ({ ...prev, subStepIndex: 0 }));
        proceedToNextStep();
      } else {
        // Move to next input in sequence
        setSessionState(prev => ({ ...prev, subStepIndex: prev.subStepIndex + 1 }));
      }
    } else {
      // Wrong input - show error and reset sequence
      addToHistory(terminal, 'error', currentStep.responses.error);

      // Show hint in learning mode
      if (isLearningMode) {
        addToHistory(terminal, 'output', `Hint: ${currentStep.responses.hint}`);
      }

      // Reset sequence
      setSessionState(prev => ({ ...prev, subStepIndex: 0 }));
    }
  };

  const handleEditorCommand = (terminal: string, command: string) => {
    // For editor steps, the expected command should open the editor
    const expectedInput = currentStep.expectedInputs[0];

    addToHistory(terminal, 'command', `${sessionState.currentPrompt[terminal]} ${command}`);

    if (command === expectedInput.input || command.includes('vim')) {
      // Open editor
      addToHistory(terminal, 'output', expectedInput.response);
      setSessionState(prev => ({ ...prev, isInEditor: true }));
    } else {
      addToHistory(terminal, 'error', currentStep.responses.error);

      if (isLearningMode) {
        addToHistory(terminal, 'output', `Hint: ${currentStep.responses.hint}`);
      }
    }
  };

  const handleEditorSave = (content: string) => {
    if (!currentStep.fileConfig) return;

    const isCorrect = content.trim() === currentStep.fileConfig.expectedFinalContent.trim();

    if (isCorrect) {
      // Correct content - close editor and proceed
      setSessionState(prev => ({ ...prev, isInEditor: false }));
      addToHistory(activeTerminal, 'output', currentStep.responses.success);

      if (currentStep.nextPromptConfig) {
        updatePrompt(activeTerminal, currentStep.nextPromptConfig);
      }

      proceedToNextStep();
      setEditorErrorMessage('');
    } else {
      // Incorrect content - show error but keep editor open
      setEditorErrorMessage(currentStep.responses.error);
    }
  };

  const handleEditorExit = () => {
    // Exit without saving - return to terminal
    setSessionState(prev => ({ ...prev, isInEditor: false }));
    setEditorErrorMessage('');
  };

  const addToHistory = (terminal: string, type: 'command' | 'output' | 'error', content: string) => {
    setSessionState(prev => ({
      ...prev,
      terminalHistory: {
        ...prev.terminalHistory,
        [terminal]: [
          ...prev.terminalHistory[terminal],
          {
            type,
            content,
            timestamp: Date.now()
          }
        ]
      }
    }));
  };

  const updatePrompt = (terminal: string, promptConfig: any) => {
    const newPrompt = `[${promptConfig.user}@${promptConfig.host} ${promptConfig.directory}]${promptConfig.symbol}`;
    setSessionState(prev => ({
      ...prev,
      currentPrompt: {
        ...prev.currentPrompt,
        [terminal]: newPrompt
      }
    }));
  };

  const proceedToNextStep = () => {
    setSessionState(prev => {
      const newState = {
        ...prev,
        correctAnswers: prev.correctAnswers + 1,
        score: Math.round(((prev.correctAnswers + 1) / scenario.steps.length) * 100)
      };

      // Check if this is the last step
      if (prev.currentStepIndex + 1 >= scenario.steps.length) {
        // Scenario complete
        if (isTestMode) {
          // Navigate to results page
          navigate(`/results/${mode}/${scenarioId}`, {
            state: {
              ...newState,
              isComplete: true,
              scenario
            }
          });
        } else {
          // Learning mode - show completion
          return { ...newState, isComplete: true };
        }
      } else {
        // Move to next step
        const nextStep = scenario.steps[prev.currentStepIndex + 1];
        if (scenario.multiTerminal && nextStep.targetTerminal !== activeTerminal) {
          setActiveTerminal(nextStep.targetTerminal || scenario.terminals[0]);
        }
        return { ...newState, currentStepIndex: prev.currentStepIndex + 1 };
      }

      return newState;
    });

    setShowHint(false);
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const getTimeColor = () => {
    if (!sessionState.timeRemaining) return 'text-foreground';
    if (sessionState.timeRemaining < 60) return 'text-destructive';
    if (sessionState.timeRemaining < 300) return 'text-yellow-500';
    return 'text-foreground';
  };

  // If in editor mode, render the editor
  if (sessionState.isInEditor && currentStep.fileConfig) {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border bg-card/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div>
                  <h1 className="text-2xl font-mono font-bold flex items-center gap-3">
                    <Terminal className="h-6 w-6" />
                    VIM Editor - {currentStep.fileConfig.filePath}
                  </h1>
                  <div className="flex items-center gap-3 mt-1">
                    <Badge variant={isTestMode ? 'destructive' : 'default'}>
                      {isTestMode ? 'Test Mode' : 'Learning Mode'}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      Step {sessionState.currentStepIndex + 1} of {scenario.steps.length}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                {isTestMode && sessionState.timeRemaining !== undefined && (
                  <div className={`flex items-center gap-2 font-mono ${getTimeColor()}`}>
                    <Clock className="h-4 w-4" />
                    <span className="font-semibold">
                      {formatTime(sessionState.timeRemaining)}
                    </span>
                  </div>
                )}
                <ThemeToggle />
              </div>
            </div>
          </div>
        </header>

        {/* Editor */}
        <div className="max-w-7xl mx-auto px-4 py-6">
          <VimEditor
            filePath={currentStep.fileConfig.filePath}
            initialContent={currentStep.fileConfig.initialContent}
            expectedContent={currentStep.fileConfig.expectedFinalContent}
            onSave={handleEditorSave}
            onExit={handleEditorExit}
            errorMessage={editorErrorMessage}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate(`/scenarios/${mode}`)}
                className="hover:bg-primary/10"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-mono font-bold flex items-center gap-3">
                  <Terminal className="h-6 w-6" />
                  {scenario.name}
                </h1>
                <div className="flex items-center gap-3 mt-1">
                  <Badge variant={isTestMode ? 'destructive' : 'default'}>
                    {isTestMode ? 'Test Mode' : 'Learning Mode'}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    Step {sessionState.currentStepIndex + 1} of {scenario.steps.length}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              {isTestMode && sessionState.timeRemaining !== undefined && (
                <div className={`flex items-center gap-2 font-mono ${getTimeColor()}`}>
                  <Clock className="h-4 w-4" />
                  <span className="font-semibold">
                    {formatTime(sessionState.timeRemaining)}
                  </span>
                </div>
              )}
              <ThemeToggle />
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4">
            <Progress value={progressPercentage} className="h-2" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Instructions Panel */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  Current Task
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-muted/30 rounded-lg border-l-4 border-primary">
                  <p className="font-mono text-sm leading-relaxed">
                    {currentStep?.instruction}
                  </p>
                </div>

                {scenario.multiTerminal && currentStep?.targetTerminal && (
                  <div className="text-sm">
                    <span className="text-muted-foreground">Target Terminal: </span>
                    <Badge variant="outline" className="font-mono">
                      {currentStep.targetTerminal}
                    </Badge>
                  </div>
                )}

                {/* Multi-Input Progress */}
                {currentStep?.interactionType === 'MULTI_INPUT' && (
                  <div className="text-sm">
                    <span className="text-muted-foreground">Input Progress: </span>
                    <Badge variant="outline" className="font-mono">
                      {sessionState.subStepIndex + 1}/{currentStep.expectedInputs.length}
                    </Badge>
                  </div>
                )}

                {/* Learning Mode Hint */}
                {isLearningMode && (
                  <div className="space-y-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowHint(!showHint)}
                      className="w-full"
                    >
                      <Lightbulb className="h-4 w-4 mr-2" />
                      {showHint ? 'Hide' : 'Show'} Hint
                    </Button>
                    {showHint && (
                      <div className="p-3 bg-primary/10 rounded-md border font-mono text-sm">
                        <span className="text-muted-foreground">Hint: </span>
                        <span className="text-primary">{currentStep.responses.hint}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Test Mode Score */}
                {isTestMode && (
                  <div className="pt-4 border-t">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Score:</span>
                      <span className="font-mono font-semibold">
                        {sessionState.correctAnswers}/{scenario.steps.length} ({sessionState.score}%)
                      </span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Terminal Panel */}
          <div className="lg:col-span-2">
            {scenario.multiTerminal ? (
              <div className="space-y-4">
                {scenario.terminals.map((terminal) => (
                  <TerminalWindow
                    key={terminal}
                    terminalName={terminal}
                    isActive={activeTerminal === terminal && currentStep?.targetTerminal === terminal}
                    history={sessionState.terminalHistory[terminal] || []}
                    currentPrompt={sessionState.currentPrompt[terminal] || `[student@${terminal} ~]$`}
                    onCommand={(command) => handleCommand(terminal, command)}
                    disabled={currentStep?.targetTerminal !== terminal}
                  />
                ))}
              </div>
            ) : (
              <TerminalWindow
                terminalName={scenario.terminals[0]}
                isActive={true}
                history={sessionState.terminalHistory[scenario.terminals[0]] || []}
                currentPrompt={sessionState.currentPrompt[scenario.terminals[0]] || `[student@${scenario.terminals[0]} ~]$`}
                onCommand={(command) => handleCommand(scenario.terminals[0], command)}
              />
            )}
          </div>
        </div>

        {/* Completion Message for Learning Mode */}
        {isLearningMode && sessionState.isComplete && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <Card className="max-w-md mx-4 bg-card/95">
              <CardHeader className="text-center">
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <CardTitle className="text-2xl font-mono">Congratulations!</CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <p className="text-muted-foreground">
                  You have successfully completed this scenario!
                </p>
                <div className="space-y-2">
                  <Button
                    className="w-full"
                    onClick={() => navigate(`/scenarios/${mode}`)}
                  >
                    Back to Scenarios
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => navigate('/')}
                  >
                    Return Home
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};
