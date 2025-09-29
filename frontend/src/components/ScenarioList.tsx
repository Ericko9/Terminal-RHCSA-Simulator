import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ThemeToggle } from './ThemeToggle';
import { ArrowLeft, Clock, FileText, Terminal, Users, Loader2 } from 'lucide-react';
import { apiService, Scenario } from '../services/api';

export const ScenarioList: React.FC = () => {
  const { mode } = useParams<{ mode: string }>();
  const navigate = useNavigate();
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchScenarios = async () => {
      try {
        setLoading(true);
        const data = await apiService.getScenarios(mode);
        setScenarios(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch scenarios');
        console.error('Error fetching scenarios:', err);
      } finally {
        setLoading(false);
      }
    };

    if (mode) {
      fetchScenarios();
    }
  }, [mode]);

  const isTestMode = mode === 'test';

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
                onClick={() => navigate('/')}
                className="hover:bg-primary/10"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-3xl font-mono font-bold flex items-center gap-3">
                  <Terminal className="h-8 w-8" />
                  {isTestMode ? 'Test Mode' : 'Learning Mode'}
                </h1>
                <p className="text-muted-foreground mt-1">
                  {isTestMode 
                    ? 'Timed practice sessions with performance evaluation'
                    : 'Interactive guided scenarios with hints and explanations'
                  }
                </p>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Scenarios Grid */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="ml-2 text-muted-foreground">Loading scenarios...</span>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <div className="text-destructive mb-4">
              <Terminal className="h-16 w-16 mx-auto mb-4" />
              <h3 className="text-xl font-mono mb-2">Error loading scenarios</h3>
              <p className="text-muted-foreground">{error}</p>
            </div>
            <Button onClick={() => window.location.reload()} variant="outline">
              Try Again
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {scenarios.map((scenario) => (
              <Card
                key={scenario.id}
                className="group hover:scale-105 transition-all duration-200 border-2 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 bg-card/80 backdrop-blur-sm"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <CardTitle className="text-xl font-mono group-hover:text-primary transition-colors">
                        {scenario.name}
                      </CardTitle>
                      <div className="flex items-center gap-2">
                        <Badge variant={scenario.difficulty === 'beginner' ? 'secondary' : 
                                     scenario.difficulty === 'intermediate' ? 'default' : 'destructive'}>
                          {scenario.difficulty}
                        </Badge>
                        {scenario.multiTerminal && (
                          <Badge variant="outline" className="text-xs">
                            <Users className="h-3 w-3 mr-1" />
                            Multi-Terminal
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                  <CardDescription className="text-sm leading-relaxed">
                    {scenario.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <FileText className="h-4 w-4" />
                      <span>{scenario.steps.length} steps</span>
                    </div>
                    {isTestMode && (
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{scenario.timeLimit}min</span>
                      </div>
                    )}
                  </div>

                  <Link to={`/simulator/${mode}/${scenario.id}`} className="block">
                    <Button
                      className={`w-full font-mono py-6 ${
                        isTestMode
                          ? 'bg-destructive hover:bg-destructive/90'
                          : 'bg-primary hover:bg-primary/90'
                      }`}
                    >
                      {isTestMode ? 'Start Test' : 'Start Practice'}
                    </Button>
                  </Link>

                  {/* Preview of first few steps */}
                  <div className="mt-4 p-3 bg-muted/30 rounded-md border">
                    <p className="text-xs text-muted-foreground mb-2 font-mono">Preview:</p>
                    <ul className="text-sm space-y-1">
                      {scenario.steps.slice(0, 3).map((step, index) => (
                        <li key={index} className="flex items-start gap-2 text-muted-foreground">
                          <span className="text-xs mt-1 font-mono">{index + 1}.</span>
                          <span className="text-xs leading-relaxed">{step.instruction}</span>
                        </li>
                      ))}
                      {scenario.steps.length > 3 && (
                        <li className="text-xs text-muted-foreground/70 italic">
                          ...and {scenario.steps.length - 3} more steps
                        </li>
                      )}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {scenarios.length === 0 && !loading && !error && (
          <div className="text-center py-12">
            <Terminal className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
            <h3 className="text-xl font-mono mb-2">No scenarios available</h3>
            <p className="text-muted-foreground mb-4">
              No scenarios found for {isTestMode ? 'test' : 'learning'} mode.
            </p>
            <div className="flex gap-2 justify-center">
              <Button onClick={() => navigate('/')} variant="outline">
                Back to Home
              </Button>
              {apiService.isAuthenticated() && (
                <Button onClick={() => navigate('/admin/dashboard')}>
                  Admin Dashboard
                </Button>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};