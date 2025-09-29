import React from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ThemeToggle } from './ThemeToggle';
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  Award, 
  Target,
  Home,
  RotateCcw
} from 'lucide-react';

export const ResultsPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { mode, scenarioId } = useParams();
  
  const sessionData = location.state;
  
  if (!sessionData || !sessionData.scenario) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-mono mb-4">No results data available</h2>
          <Button onClick={() => navigate('/')} variant="outline">
            Return Home
          </Button>
        </div>
      </div>
    );
  }

  const { 
    scenario, 
    correctAnswers, 
    score, 
    startTime, 
    timeUp = false,
    isComplete = false 
  } = sessionData;
  
  const totalSteps = scenario.steps.length;
  const endTime = Date.now();
  const totalTimeSeconds = Math.floor((endTime - startTime) / 1000);
  const isPassed = score >= 80;

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const getScoreColor = () => {
    if (score >= 80) return 'text-green-600 dark:text-green-400';
    if (score >= 60) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  };

  const getScoreBadgeVariant = () => {
    if (score >= 80) return 'default';
    return 'destructive';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-mono font-bold">Test Results</h1>
              <p className="text-muted-foreground mt-1">{scenario.name}</p>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Results Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Status Card */}
          <Card className="border-2">
            <CardHeader className="text-center pb-4">
              <div className="flex items-center justify-center mb-4">
                {timeUp ? (
                  <XCircle className="h-20 w-20 text-destructive" />
                ) : isPassed ? (
                  <CheckCircle className="h-20 w-20 text-green-600 dark:text-green-400" />
                ) : (
                  <XCircle className="h-20 w-20 text-destructive" />
                )}
              </div>
              <CardTitle className="text-4xl font-mono mb-2">
                {timeUp ? 'TIME UP' : isPassed ? 'PASSED' : 'FAILED'}
              </CardTitle>
              <div className={`text-6xl font-mono font-bold ${getScoreColor()}`}>
                {score}%
              </div>
              <Badge variant={getScoreBadgeVariant()} className="text-lg px-4 py-1 mt-2">
                {correctAnswers} of {totalSteps} steps correct
              </Badge>
            </CardHeader>
          </Card>

          {/* Detailed Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Score</CardTitle>
                <Target className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold font-mono ${getScoreColor()}`}>
                  {score}%
                </div>
                <p className="text-xs text-muted-foreground">
                  {isPassed ? 'Passing grade (≥80%)' : 'Below passing grade'}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Correct Steps</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold font-mono">
                  {correctAnswers}/{totalSteps}
                </div>
                <p className="text-xs text-muted-foreground">
                  Steps completed correctly
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Time Taken</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold font-mono">
                  {formatTime(totalTimeSeconds)}
                </div>
                <p className="text-xs text-muted-foreground">
                  {scenario.timeLimit ? `Limit: ${scenario.timeLimit}min` : 'No time limit'}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Difficulty</CardTitle>
                <Award className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold capitalize">
                  {scenario.difficulty}
                </div>
                <p className="text-xs text-muted-foreground">
                  Scenario complexity level
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Feedback Messages */}
          <Card>
            <CardHeader>
              <CardTitle>Performance Feedback</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {timeUp && (
                  <div className="p-4 bg-destructive/10 border-l-4 border-destructive rounded">
                    <h4 className="font-semibold text-destructive mb-2">Time Expired</h4>
                    <p className="text-sm">
                      The time limit was reached before you could complete all steps. 
                      In a real exam environment, time management is crucial for success.
                    </p>
                  </div>
                )}
                
                {isPassed && !timeUp && (
                  <div className="p-4 bg-green-500/10 border-l-4 border-green-500 rounded">
                    <h4 className="font-semibold text-green-600 dark:text-green-400 mb-2">
                      Excellent Performance!
                    </h4>
                    <p className="text-sm">
                      You've demonstrated strong command of Linux system administration concepts. 
                      Keep practicing to maintain and improve your skills.
                    </p>
                  </div>
                )}
                
                {!isPassed && !timeUp && (
                  <div className="p-4 bg-yellow-500/10 border-l-4 border-yellow-500 rounded">
                    <h4 className="font-semibold text-yellow-600 dark:text-yellow-400 mb-2">
                      Room for Improvement
                    </h4>
                    <p className="text-sm">
                      Review the commands and concepts from this scenario. 
                      Practice more in Learning Mode to strengthen your understanding before retaking the test.
                    </p>
                  </div>
                )}

                <div className="p-4 bg-muted/30 rounded border">
                  <h4 className="font-semibold mb-2">Next Steps</h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• Review commands you struggled with</li>
                    <li>• Practice similar scenarios in Learning Mode</li>
                    <li>• Focus on time management for timed tests</li>
                    <li>• Study RHCSA documentation and man pages</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              onClick={() => navigate(`/simulator/${mode}/${scenarioId}`)}
              className="flex-1"
              size="lg"
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Retry Scenario
            </Button>
            
            <Button
              onClick={() => navigate(`/scenarios/${mode}`)}
              variant="outline"
              className="flex-1"
              size="lg"
            >
              <Target className="h-4 w-4 mr-2" />
              More {mode === 'test' ? 'Tests' : 'Practice'}
            </Button>
            
            <Button
              onClick={() => navigate('/')}
              variant="outline"
              className="flex-1"
              size="lg"
            >
              <Home className="h-4 w-4 mr-2" />
              Home
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};