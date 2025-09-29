import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { Badge } from './ui/badge';
import { ThemeToggle } from './ThemeToggle';
import {
  ArrowLeft,
  Plus,
  Trash2,
  Save,
  GripVertical,
  Terminal,
  Code,
  Server,
  Monitor,
  FileEdit,
  Command
} from 'lucide-react';
import { apiService, Scenario } from '../services/api';
import { toast } from 'sonner';

interface StepFormData {
  id: string;
  stepNumber: number;
  targetTerminal: string;
  instruction: string;
  interactionType: 'standard-cli' | 'multi-input-cli' | 'file-editor-vim';

  // Standard CLI fields
  expectedCommand: string;
  showCommand: string;
  correctResponse: string;
  wrongResponse: string;

  // Multi-input CLI fields
  inputSequence: Array<{
    input: string;
    response: string;
    isPassword?: boolean;
  }>;
  sequenceHint: string;

  // Vim editor fields
  vimConfig: {
    filePath: string;
    initialContent: string;
    expectedContent: string;
    successMessage: string;
    wrongContentHint: string;
  };

  nextPrompt?: {
    user: string;
    host: string;
    directory: string;
    promptSymbol: string;
  };
}

interface ScenarioFormData {
  name: string;
  description: string;
  mode: 'learning' | 'test';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  environmentType: 'standard-ssh' | 'multi-ssh' | 'system-console';
  multiTerminal: boolean;
  terminals: string[];
  timeLimit: number;
  steps: StepFormData[];
}

export const ScenarioBuilder: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = Boolean(id);

  const [formData, setFormData] = useState<ScenarioFormData>({
    name: '',
    description: '',
    mode: 'learning',
    difficulty: 'beginner',
    environmentType: 'standard-ssh',
    multiTerminal: false,
    terminals: ['workstation'],
    timeLimit: 15,
    steps: []
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Check authentication
  useEffect(() => {
    const isAuth = localStorage.getItem('adminAuth');
    if (!isAuth) {
      navigate('/admin/login');
    }
  }, [navigate]);

  // Load existing scenario for editing
  useEffect(() => {
    if (isEditing && id) {
      const loadScenario = async () => {
        try {
          setLoading(true);
          const scenario = await apiService.getScenarioById(id);
          setFormData({
            name: scenario.name,
            description: scenario.description,
            mode: scenario.mode,
            difficulty: scenario.difficulty,
            environmentType: scenario.environmentType,
            multiTerminal: scenario.multiTerminal,
            terminals: [...scenario.terminals],
            timeLimit: scenario.timeLimit || 15,
            steps: scenario.steps.map((step: any, index: number) => ({
              id: step.id || `step-${index + 1}`,
              stepNumber: step.stepNumber || index + 1,
              targetTerminal: step.targetTerminal || scenario.terminals[0],
              instruction: step.instruction,
              interactionType: step.interactionType?.toLowerCase().replace(/_/g, '-') || 'standard-cli',
              expectedCommand: step.expectedInputs?.[0]?.input || '',
              showCommand: step.expectedInputs?.[0]?.input || '',
              correctResponse: step.expectedInputs?.[0]?.response || step.responses?.success || '',
              wrongResponse: step.responses?.error || '',
              inputSequence: step.expectedInputs?.map((input: any) => ({
                input: input.input,
                response: input.response,
                isPassword: input.isPassword || false
              })) || [],
              sequenceHint: step.responses?.hint || '',
              vimConfig: step.fileConfig ? {
                filePath: step.fileConfig.filePath || '',
                initialContent: step.fileConfig.initialContent || '',
                expectedContent: step.fileConfig.expectedFinalContent || '',
                successMessage: step.responses?.success || '',
                wrongContentHint: step.responses?.error || ''
              } : {
                filePath: '',
                initialContent: '',
                expectedContent: '',
                successMessage: '',
                wrongContentHint: ''
              },
              nextPrompt: step.nextPromptConfig ? {
                user: step.nextPromptConfig.user || '',
                host: step.nextPromptConfig.host || '',
                directory: step.nextPromptConfig.directory || '',
                promptSymbol: step.nextPromptConfig.symbol || ''
              } : undefined
            }))
          });
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Failed to load scenario');
          console.error('Error loading scenario:', err);
        } finally {
          setLoading(false);
        }
      };

      loadScenario();
    }
  }, [isEditing, id]);

  // Update terminals and multiTerminal based on environment type
  useEffect(() => {
    const newMultiTerminal = formData.environmentType === 'multi-ssh';
    const newTerminals = formData.environmentType === 'system-console'
      ? ['console']
      : newMultiTerminal
      ? formData.terminals.length > 1 ? formData.terminals : ['workstation', 'servera']
      : ['workstation'];

    setFormData(prev => ({
      ...prev,
      multiTerminal: newMultiTerminal,
      terminals: newTerminals,
      steps: prev.steps.map(step => ({
        ...step,
        targetTerminal: newTerminals.includes(step.targetTerminal)
          ? step.targetTerminal
          : newTerminals[0]
      }))
    }));
  }, [formData.environmentType]);

  const addStep = () => {
    const newStep: StepFormData = {
      id: `step-${formData.steps.length + 1}`,
      stepNumber: formData.steps.length + 1,
      targetTerminal: formData.terminals[0],
      instruction: '',
      interactionType: 'standard-cli',
      expectedCommand: '',
      showCommand: '',
      correctResponse: '',
      wrongResponse: '',
      inputSequence: [],
      sequenceHint: '',
      vimConfig: {
        filePath: '',
        initialContent: '',
        expectedContent: '',
        successMessage: '',
        wrongContentHint: ''
      },
      nextPrompt: undefined
    };

    setFormData(prev => ({
      ...prev,
      steps: [...prev.steps, newStep]
    }));
  };

  const removeStep = (stepId: string) => {
    setFormData(prev => ({
      ...prev,
      steps: prev.steps
        .filter(step => step.id !== stepId)
        .map((step, index) => ({ ...step, stepNumber: index + 1 }))
    }));
  };

  const updateStep = (stepId: string, updates: Partial<StepFormData>) => {
    setFormData(prev => ({
      ...prev,
      steps: prev.steps.map(step =>
        step.id === stepId ? { ...step, ...updates } : step
      )
    }));
  };

  const addTerminal = () => {
    const terminalName = prompt('Enter terminal name (e.g., servera, serverb):');
    if (terminalName && !formData.terminals.includes(terminalName)) {
      setFormData(prev => ({
        ...prev,
        terminals: [...prev.terminals, terminalName]
      }));
    }
  };

  const removeTerminal = (terminalName: string) => {
    if (formData.terminals.length > 1) {
      setFormData(prev => ({
        ...prev,
        terminals: prev.terminals.filter(t => t !== terminalName),
        steps: prev.steps.map(step => ({
          ...step,
          targetTerminal: step.targetTerminal === terminalName
            ? prev.terminals.find(t => t !== terminalName) || prev.terminals[0]
            : step.targetTerminal
        }))
      }));
    }
  };

  const addInputToSequence = (stepId: string) => {
    updateStep(stepId, {
      inputSequence: [
        ...formData.steps.find(s => s.id === stepId)?.inputSequence || [],
        { input: '', response: '' }
      ]
    });
  };

  const updateInputSequence = (stepId: string, index: number, field: 'input' | 'response', value: string) => {
    const step = formData.steps.find(s => s.id === stepId);
    if (step) {
      const newSequence = [...step.inputSequence];
      newSequence[index] = { ...newSequence[index], [field]: value };
      updateStep(stepId, { inputSequence: newSequence });
    }
  };

  const removeInputFromSequence = (stepId: string, index: number) => {
    const step = formData.steps.find(s => s.id === stepId);
    if (step) {
      const newSequence = step.inputSequence.filter((_, i) => i !== index);
      updateStep(stepId, { inputSequence: newSequence });
    }
  };

  const handleSave = async () => {
    // Validation
    if (!formData.name.trim()) {
      toast.error('Scenario name is required');
      return;
    }
    if (!formData.description.trim()) {
      toast.error('Scenario description is required');
      return;
    }
    if (formData.steps.length === 0) {
      toast.error('At least one step is required');
      return;
    }

    // Validate all steps based on their interaction type
    for (let i = 0; i < formData.steps.length; i++) {
      const step = formData.steps[i];
      if (!step.instruction.trim()) {
        toast.error(`Step ${i + 1}: Instruction is required`);
        return;
      }

      switch (step.interactionType) {
        case 'standard-cli':
          if (!step.expectedCommand.trim()) {
            toast.error(`Step ${i + 1}: Expected command is required`);
            return;
          }
          if (!step.correctResponse.trim()) {
            toast.error(`Step ${i + 1}: Correct response is required`);
            return;
          }
          if (!step.wrongResponse.trim()) {
            toast.error(`Step ${i + 1}: Wrong response is required`);
            return;
          }
          break;

        case 'multi-input-cli':
          if (step.inputSequence.length === 0) {
            toast.error(`Step ${i + 1}: At least one input sequence is required`);
            return;
          }
          for (let j = 0; j < step.inputSequence.length; j++) {
            if (!step.inputSequence[j].input.trim()) {
              toast.error(`Step ${i + 1}: Input ${j + 1} is required`);
              return;
            }
            if (!step.inputSequence[j].response.trim()) {
              toast.error(`Step ${i + 1}: Response ${j + 1} is required`);
              return;
            }
          }
          break;

        case 'file-editor-vim':
          if (!step.vimConfig.filePath.trim()) {
            toast.error(`Step ${i + 1}: File path is required for vim editor`);
            return;
          }
          if (!step.vimConfig.expectedContent.trim()) {
            toast.error(`Step ${i + 1}: Expected file content is required`);
            return;
          }
          break;
      }
    }

    setIsSaving(true);

    try {
      // Transform form data to match backend structure
      const scenarioData = {
        id: isEditing ? id : formData.name.toLowerCase().replace(/\s+/g, '-'),
        name: formData.name,
        description: formData.description,
        mode: formData.mode,
        difficulty: formData.difficulty,
        environmentType: formData.environmentType,
        multiTerminal: formData.multiTerminal,
        terminals: formData.terminals,
        timeLimit: formData.timeLimit,
        steps: formData.steps.map(step => ({
          stepNumber: step.stepNumber,
          targetTerminal: step.targetTerminal,
          interactionType: step.interactionType.toUpperCase().replace(/-/g, '_'),
          instruction: step.instruction,
          expectedInputs: step.interactionType === 'standard-cli'
            ? [{ input: step.expectedCommand, response: step.correctResponse, isPassword: false }]
            : step.inputSequence.map(seq => ({ input: seq.input, response: seq.response, isPassword: seq.isPassword || false })),
          fileConfig: step.interactionType === 'file-editor-vim' ? {
            filePath: step.vimConfig.filePath,
            initialContent: step.vimConfig.initialContent,
            expectedFinalContent: step.vimConfig.expectedContent
          } : undefined,
          responses: {
            success: step.correctResponse || step.vimConfig.successMessage || 'Correct!',
            error: step.wrongResponse || step.vimConfig.wrongContentHint || 'Incorrect',
            hint: step.sequenceHint || step.wrongResponse || 'Try again'
          },
          nextPromptConfig: step.nextPrompt ? {
            user: step.nextPrompt.user,
            host: step.nextPrompt.host,
            directory: step.nextPrompt.directory,
            symbol: step.nextPrompt.promptSymbol
          } : undefined
        }))
      };

      if (isEditing) {
        await apiService.updateScenario(id!, scenarioData);
        toast.success('Scenario updated successfully');
      } else {
        await apiService.createScenario(scenarioData);
        toast.success('Scenario created successfully');
      }

      navigate('/admin/dashboard');
    } catch (error) {
      console.error('Error saving scenario:', error);
      toast.error(`Failed to ${isEditing ? 'update' : 'create'} scenario: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsSaving(false);
    }
  };

  const getEnvironmentIcon = (type: string) => {
    switch (type) {
      case 'standard-ssh': return <Server className="h-4 w-4" />;
      case 'multi-ssh': return <Terminal className="h-4 w-4" />;
      case 'system-console': return <Monitor className="h-4 w-4" />;
      default: return <Server className="h-4 w-4" />;
    }
  };

  const getInteractionIcon = (type: string) => {
    switch (type) {
      case 'standard-cli': return <Command className="h-4 w-4" />;
      case 'multi-input-cli': return <Code className="h-4 w-4" />;
      case 'file-editor-vim': return <FileEdit className="h-4 w-4" />;
      default: return <Command className="h-4 w-4" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Terminal className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
          <h3 className="text-lg font-mono mb-2">Loading scenario...</h3>
          <p className="text-muted-foreground">Please wait while we fetch the scenario data</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center max-w-md">
          <Terminal className="h-16 w-16 mx-auto mb-4 text-destructive" />
          <h2 className="text-2xl font-mono mb-2">Error loading scenario</h2>
          <p className="text-muted-foreground mb-4">{error}</p>
          <Button onClick={() => navigate('/admin/dashboard')} variant="outline">
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate('/admin/dashboard')}
                className="hover:bg-primary/10"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-mono">
                  {isEditing ? 'Edit' : 'Create'} Scenario
                </h1>
                <p className="text-muted-foreground">
                  {isEditing ? 'Modify existing' : 'Build a new'} practice scenario
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button
                onClick={handleSave}
                disabled={isSaving}
                className="flex items-center gap-2"
              >
                <Save className="h-4 w-4" />
                {isSaving ? 'Saving...' : 'Save Scenario'}
              </Button>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* General Information */}
          <Card>
            <CardHeader>
              <CardTitle>General Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Scenario Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g., File Management Basics"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="mode">Mode</Label>
                  <Select
                    value={formData.mode}
                    onValueChange={(value: 'learning' | 'test') =>
                      setFormData(prev => ({ ...prev, mode: value }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="learning">Learning Mode</SelectItem>
                      <SelectItem value="test">Test Mode</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="difficulty">Difficulty</Label>
                  <Select
                    value={formData.difficulty}
                    onValueChange={(value: 'beginner' | 'intermediate' | 'advanced') =>
                      setFormData(prev => ({ ...prev, difficulty: value }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {formData.mode === 'test' && (
                  <div className="space-y-2">
                    <Label htmlFor="timeLimit">Time Limit (minutes)</Label>
                    <Input
                      id="timeLimit"
                      type="number"
                      min="1"
                      max="120"
                      value={formData.timeLimit}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        timeLimit: parseInt(e.target.value) || 15
                      }))}
                    />
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Brief description of what this scenario teaches..."
                  rows={3}
                />
              </div>

              {/* Environment Type Configuration */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="environmentType">Scenario Environment Type</Label>
                  <Select
                    value={formData.environmentType}
                    onValueChange={(value: 'standard-ssh' | 'multi-ssh' | 'system-console') =>
                      setFormData(prev => ({ ...prev, environmentType: value }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="standard-ssh">
                        <div className="flex items-center gap-2">
                          <Server className="h-4 w-4" />
                          Standard SSH Terminal (Single Server)
                        </div>
                      </SelectItem>
                      <SelectItem value="multi-ssh">
                        <div className="flex items-center gap-2">
                          <Terminal className="h-4 w-4" />
                          Multi-SSH Terminal (Multiple Servers)
                        </div>
                      </SelectItem>
                      <SelectItem value="system-console">
                        <div className="flex items-center gap-2">
                          <Monitor className="h-4 w-4" />
                          System Console
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-sm text-muted-foreground">
                    {formData.environmentType === 'standard-ssh' && 'Simulates a single SSH connection to one server.'}
                    {formData.environmentType === 'multi-ssh' && 'Simulates SSH connections to multiple distinct servers.'}
                    {formData.environmentType === 'system-console' && 'Simulates direct interaction with the system console for initial configuration tasks.'}
                  </p>
                </div>

                {/* Multi-SSH Terminal Configuration */}
                {formData.environmentType === 'multi-ssh' && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Terminals</Label>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={addTerminal}
                      >
                        <Plus className="h-4 w-4 mr-1" />
                        Add Terminal
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {formData.terminals.map((terminal) => (
                        <Badge
                          key={terminal}
                          variant="secondary"
                          className="flex items-center gap-1 px-3 py-1"
                        >
                          <Terminal className="h-3 w-3" />
                          {terminal}
                          {formData.terminals.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeTerminal(terminal)}
                              className="ml-1 text-muted-foreground hover:text-destructive"
                            >
                              ×
                            </button>
                          )}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Steps Builder */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Steps ({formData.steps.length})</CardTitle>
                <Button onClick={addStep} size="sm">
                  <Plus className="h-4 w-4 mr-1" />
                  Add Step
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {formData.steps.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <p>No steps added yet. Click "Add Step" to create your first step.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {formData.steps.map((step) => (
                    <Card key={step.id} className="border-l-4 border-primary">
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <GripVertical className="h-4 w-4 text-muted-foreground" />
                            <Badge variant="outline">Step {step.stepNumber}</Badge>
                            <Badge variant="secondary" className="text-xs flex items-center gap-1">
                              {getInteractionIcon(step.interactionType)}
                              {step.interactionType}
                            </Badge>
                            {(formData.multiTerminal || formData.environmentType !== 'standard-ssh') && (
                              <Badge variant="outline" className="text-xs">
                                {step.targetTerminal}
                              </Badge>
                            )}
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeStep(step.id)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {/* Target Terminal and Interaction Type */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {(formData.multiTerminal || formData.environmentType !== 'standard-ssh') && (
                            <div className="space-y-2">
                              <Label>Target Terminal</Label>
                              <Select
                                value={step.targetTerminal}
                                onValueChange={(value) => updateStep(step.id, { targetTerminal: value })}
                              >
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {formData.terminals.map((terminal) => (
                                    <SelectItem key={terminal} value={terminal}>
                                      {terminal}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                          )}

                          <div className="space-y-2">
                            <Label>Interaction Type</Label>
                            <Select
                              value={step.interactionType}
                              onValueChange={(value: 'standard-cli' | 'multi-input-cli' | 'file-editor-vim') =>
                                updateStep(step.id, { interactionType: value })
                              }
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="standard-cli">
                                  <div className="flex items-center gap-2">
                                    <Command className="h-4 w-4" />
                                    Standard CLI Command
                                  </div>
                                </SelectItem>
                                <SelectItem value="multi-input-cli">
                                  <div className="flex items-center gap-2">
                                    <Code className="h-4 w-4" />
                                    Multi-Input CLI Sequence
                                  </div>
                                </SelectItem>
                                <SelectItem value="file-editor-vim">
                                  <div className="flex items-center gap-2">
                                    <FileEdit className="h-4 w-4" />
                                    File Editor (Vim Simulation)
                                  </div>
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        {/* Common Instruction Field */}
                        <div className="space-y-2">
                          <Label>Instruction</Label>
                          <Textarea
                            value={step.instruction}
                            onChange={(e) => updateStep(step.id, { instruction: e.target.value })}
                            placeholder="What should the user do in this step?"
                            rows={2}
                          />
                        </div>

                        {/* Interaction Type Specific Fields */}
                        {step.interactionType === 'standard-cli' && (
                          <>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label>Expected Command</Label>
                                <Input
                                  value={step.expectedCommand}
                                  onChange={(e) => updateStep(step.id, { expectedCommand: e.target.value })}
                                  placeholder="mkdir projects"
                                  className="font-mono text-sm"
                                />
                              </div>

                              {formData.mode === 'learning' && (
                                <div className="space-y-2">
                                  <Label>Show Command (Hint)</Label>
                                  <Input
                                    value={step.showCommand}
                                    onChange={(e) => updateStep(step.id, { showCommand: e.target.value })}
                                    placeholder="Command to show as hint"
                                    className="font-mono text-sm"
                                  />
                                </div>
                              )}
                            </div>

                            <div className="space-y-2">
                              <Label>Correct Response</Label>
                              <Textarea
                                value={step.correctResponse}
                                onChange={(e) => updateStep(step.id, { correctResponse: e.target.value })}
                                placeholder="Output when command is correct (without the next prompt)"
                                rows={3}
                                className="font-mono text-sm"
                              />
                            </div>

                            <div className="space-y-2">
                              <Label>Wrong Response/Hint</Label>
                              <Textarea
                                value={step.wrongResponse}
                                onChange={(e) => updateStep(step.id, { wrongResponse: e.target.value })}
                                placeholder="Message to show when command is incorrect"
                                rows={2}
                              />
                            </div>
                          </>
                        )}

                        {step.interactionType === 'multi-input-cli' && (
                          <>
                            <div className="space-y-4">
                              <div className="flex items-center justify-between">
                                <Label>Input Sequence</Label>
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="sm"
                                  onClick={() => addInputToSequence(step.id)}
                                >
                                  <Plus className="h-4 w-4 mr-1" />
                                  Add Input
                                </Button>
                              </div>

                              {step.inputSequence.map((sequence, index) => (
                                <div key={index} className="border rounded-md p-4 space-y-3">
                                  <div className="flex items-center justify-between">
                                    <Label>Input/Response {index + 1}</Label>
                                    <Button
                                      type="button"
                                      variant="outline"
                                      size="sm"
                                      onClick={() => removeInputFromSequence(step.id, index)}
                                      className="text-destructive hover:text-destructive"
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </Button>
                                  </div>
                                  <div className="grid grid-cols-1 gap-3">
                                    <div className="space-y-1">
                                      <Label className="text-sm">Input (command/text user types)</Label>
                                      <Input
                                        value={sequence.input}
                                        onChange={(e) => updateInputSequence(step.id, index, 'input', e.target.value)}
                                        placeholder="su -"
                                        className="font-mono text-sm"
                                      />
                                    </div>
                                    <div className="space-y-1">
                                      <Label className="text-sm">Response (system output)</Label>
                                      <Textarea
                                        value={sequence.response}
                                        onChange={(e) => updateInputSequence(step.id, index, 'response', e.target.value)}
                                        placeholder="Password: "
                                        rows={2}
                                        className="font-mono text-sm"
                                      />
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>

                            <div className="space-y-2">
                              <Label>Sequence Hint</Label>
                              <Textarea
                                value={step.sequenceHint}
                                onChange={(e) => updateStep(step.id, { sequenceHint: e.target.value })}
                                placeholder="Hint to show when the sequence is incorrect"
                                rows={2}
                              />
                            </div>
                          </>
                        )}

                        {step.interactionType === 'file-editor-vim' && (
                          <>
                            <div className="space-y-4">
                              <div className="space-y-2">
                                <Label>File Path to Edit</Label>
                                <Input
                                  value={step.vimConfig.filePath}
                                  onChange={(e) => updateStep(step.id, {
                                    vimConfig: { ...step.vimConfig, filePath: e.target.value }
                                  })}
                                  placeholder="/etc/hosts"
                                  className="font-mono text-sm"
                                />
                              </div>

                              <div className="space-y-2">
                                <Label>Initial File Content</Label>
                                <Textarea
                                  value={step.vimConfig.initialContent}
                                  onChange={(e) => updateStep(step.id, {
                                    vimConfig: { ...step.vimConfig, initialContent: e.target.value }
                                  })}
                                  placeholder="Content of the file before editing..."
                                  rows={4}
                                  className="font-mono text-sm"
                                />
                              </div>

                              <div className="space-y-2">
                                <Label>Expected Final File Content</Label>
                                <Textarea
                                  value={step.vimConfig.expectedContent}
                                  onChange={(e) => updateStep(step.id, {
                                    vimConfig: { ...step.vimConfig, expectedContent: e.target.value }
                                  })}
                                  placeholder="Expected content after user's edits..."
                                  rows={4}
                                  className="font-mono text-sm"
                                />
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <Label>Success Message</Label>
                                  <Input
                                    value={step.vimConfig.successMessage}
                                    onChange={(e) => updateStep(step.id, {
                                      vimConfig: { ...step.vimConfig, successMessage: e.target.value }
                                    })}
                                    placeholder='"/etc/hosts" 4L, 120C written'
                                    className="font-mono text-sm"
                                  />
                                </div>

                                <div className="space-y-2">
                                  <Label>Wrong Content Hint</Label>
                                  <Input
                                    value={step.vimConfig.wrongContentHint}
                                    onChange={(e) => updateStep(step.id, {
                                      vimConfig: { ...step.vimConfig, wrongContentHint: e.target.value }
                                    })}
                                    placeholder="Hint when file content is incorrect"
                                  />
                                </div>
                              </div>
                            </div>
                          </>
                        )}

                        {/* Next Prompt Configuration */}
                        <div className="space-y-4 border-t pt-4">
                          <div className="flex items-center gap-2">
                            <Label className="font-semibold">Next Prompt Configuration</Label>
                            <Badge variant="outline" className="text-xs">Optional</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Configure the prompt for the next step. Leave empty to keep the current prompt unchanged.
                          </p>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="space-y-2">
                              <Label>User</Label>
                              <Input
                                value={step.nextPrompt?.user || ''}
                                onChange={(e) => {
                                  const nextPrompt = step.nextPrompt || { user: '', host: '', directory: '', promptSymbol: '' };
                                  updateStep(step.id, {
                                    nextPrompt: { ...nextPrompt, user: e.target.value }
                                  });
                                }}
                                placeholder="student, root"
                                className="font-mono text-sm"
                              />
                            </div>

                            <div className="space-y-2">
                              <Label>Host</Label>
                              <Input
                                value={step.nextPrompt?.host || ''}
                                onChange={(e) => {
                                  const nextPrompt = step.nextPrompt || { user: '', host: '', directory: '', promptSymbol: '' };
                                  updateStep(step.id, {
                                    nextPrompt: { ...nextPrompt, host: e.target.value }
                                  });
                                }}
                                placeholder="workstation, servera"
                                className="font-mono text-sm"
                              />
                            </div>

                            <div className="space-y-2">
                              <Label>Directory</Label>
                              <Input
                                value={step.nextPrompt?.directory || ''}
                                onChange={(e) => {
                                  const nextPrompt = step.nextPrompt || { user: '', host: '', directory: '', promptSymbol: '' };
                                  updateStep(step.id, {
                                    nextPrompt: { ...nextPrompt, directory: e.target.value }
                                  });
                                }}
                                placeholder="~, /etc, /var/log"
                                className="font-mono text-sm"
                              />
                            </div>

                            <div className="space-y-2">
                              <Label>Symbol</Label>
                              <Input
                                value={step.nextPrompt?.promptSymbol || ''}
                                onChange={(e) => {
                                  const nextPrompt = step.nextPrompt || { user: '', host: '', directory: '', promptSymbol: '' };
                                  updateStep(step.id, {
                                    nextPrompt: { ...nextPrompt, promptSymbol: e.target.value }
                                  });
                                }}
                                placeholder="$, #"
                                className="font-mono text-sm"
                              />
                            </div>
                          </div>

                          {/* Preview */}
                          {step.nextPrompt && (
                            step.nextPrompt.user || step.nextPrompt.host || step.nextPrompt.directory || step.nextPrompt.promptSymbol
                          ) && (
                            <div className="p-3 bg-muted/30 rounded-md border">
                              <Label className="text-xs text-muted-foreground">Preview:</Label>
                              <div className="font-mono text-sm mt-1">
                                [{step.nextPrompt?.user || 'user'}@{step.nextPrompt?.host || 'host'} {step.nextPrompt?.directory || 'dir'}]{step.nextPrompt?.promptSymbol || '$'}{' '}
                              </div>
                            </div>
                          )}

                          {/* Clear button */}
                          {step.nextPrompt && (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => updateStep(step.id, { nextPrompt: undefined })}
                              className="text-destructive hover:text-destructive"
                            >
                              Clear Prompt Configuration
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};
