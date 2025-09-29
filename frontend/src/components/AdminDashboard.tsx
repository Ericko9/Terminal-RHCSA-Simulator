import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ThemeToggle } from './ThemeToggle';
import {
  Plus,
  Edit,
  Trash2,
  LogOut,
  FileText,
  Clock,
  Users,
  Target,
  BookOpen,
  Timer,
  BarChart3,
  Loader2,
  Terminal,
  Server,
  Monitor
} from 'lucide-react';
import { apiService, Scenario } from '../services/api';
import { toast } from 'sonner';

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Check if user is authenticated
  useEffect(() => {
    if (!apiService.isAuthenticated()) {
      navigate('/admin/login');
      return;
    }

    fetchScenarios();
  }, [navigate]);

  const fetchScenarios = async () => {
    try {
      setLoading(true);
      const data = await apiService.getScenarios();
      setScenarios(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch scenarios');
      console.error('Error fetching scenarios:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await apiService.logout();
      toast.success('Logged out successfully');
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
      toast.error('Logout failed');
    }
  };

  const handleDeleteScenario = async (scenarioId: string) => {
    if (!window.confirm('Are you sure you want to delete this scenario?')) {
      return;
    }

    try {
      await apiService.deleteScenario(scenarioId);
      setScenarios(prev => prev.filter(s => s.id !== scenarioId));
      toast.success('Scenario deleted successfully');
    } catch (error) {
      toast.error('Failed to delete scenario');
      console.error('Delete error:', error);
    }
  };

  const learningScenarios = scenarios.filter(s => s.mode === 'learning');
  const testScenarios = scenarios.filter(s => s.mode === 'test');

  // Mock statistics
  const stats = {
    totalScenarios: scenarios.length,
    learningScenarios: learningScenarios.length,
    testScenarios: testScenarios.length,
    avgCompletionRate: 78 // Mock data
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-mono font-bold">Admin Dashboard</h1>
              <p className="text-muted-foreground mt-1">
                Manage scenarios and view platform statistics
              </p>
            </div>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <Button
                variant="outline"
                onClick={handleLogout}
                className="flex items-center gap-2"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="ml-2 text-muted-foreground">Loading scenarios...</span>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <div className="text-destructive mb-4">
              <h3 className="text-xl font-mono mb-2">Error loading scenarios</h3>
              <p className="text-muted-foreground">{error}</p>
            </div>
            <Button onClick={fetchScenarios} variant="outline">
              Try Again
            </Button>
          </div>
        ) : (
          <>
            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Scenarios</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold font-mono">{stats.totalScenarios}</div>
                  <p className="text-xs text-muted-foreground">
                    Active practice materials
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Learning Mode</CardTitle>
                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold font-mono">{stats.learningScenarios}</div>
                  <p className="text-xs text-muted-foreground">
                    Guided practice scenarios
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Test Mode</CardTitle>
                  <Timer className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold font-mono">{stats.testScenarios}</div>
                  <p className="text-xs text-muted-foreground">
                    Timed test scenarios
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Avg. Completion</CardTitle>
                  <BarChart3 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold font-mono">{stats.avgCompletionRate}%</div>
                  <p className="text-xs text-muted-foreground">
                    User success rate
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <div className="mb-8">
              <h2 className="text-xl font-mono font-semibold mb-4">Quick Actions</h2>
              <div className="flex gap-4">
                <Link to="/admin/scenario/new">
                  <Button size="lg" className="flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Create New Scenario
                  </Button>
                </Link>
                <Button variant="outline" size="lg" onClick={fetchScenarios}>
                  Refresh Data
                </Button>
              </div>
            </div>

            {/* Scenarios Management */}
            <div className="space-y-6">
              <h2 className="text-xl font-mono font-semibold">Manage Scenarios</h2>

              {/* Learning Mode Scenarios */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5" />
                    Learning Mode Scenarios
                  </CardTitle>
                  <CardDescription>
                    Guided practice scenarios with hints and step-by-step instructions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b text-left">
                          <th className="pb-3 font-mono text-sm font-semibold">Scenario Name</th>
                          <th className="pb-3 font-mono text-sm font-semibold">Mode</th>
                          <th className="pb-3 font-mono text-sm font-semibold">Difficulty</th>
                          <th className="pb-3 font-mono text-sm font-semibold">Environment</th>
                          <th className="pb-3 font-mono text-sm font-semibold">Steps</th>
                          <th className="pb-3 font-mono text-sm font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="space-y-2">
                        {learningScenarios.map((scenario) => (
                          <tr key={scenario.id} className="border-b border-border/50 hover:bg-muted/30">
                            <td className="py-3">
                              <div>
                                <div className="font-semibold font-mono">{scenario.name}</div>
                                <div className="text-sm text-muted-foreground overflow-hidden"
                                     style={{
                                       display: '-webkit-box',
                                       WebkitLineClamp: 2,
                                       WebkitBoxOrient: 'vertical'
                                     }}>
                                  {scenario.description.length > 80
                                    ? `${scenario.description.substring(0, 80)}...`
                                    : scenario.description
                                  }
                                </div>
                              </div>
                            </td>
                            <td className="py-3">
                              <div className="flex items-center gap-2">
                                <BookOpen className="h-4 w-4 text-primary" />
                                <span className="font-mono text-sm">
                                  {scenario.mode === 'learning' ? 'Learning' : 'Test'}
                                </span>
                              </div>
                            </td>
                            <td className="py-3">
                              <Badge
                                variant={scenario.difficulty === 'beginner' ? 'secondary' :
                                        scenario.difficulty === 'intermediate' ? 'outline' : 'destructive'}
                                className="font-mono text-xs"
                              >
                                {scenario.difficulty}
                              </Badge>
                            </td>
                            <td className="py-3">
                              <div className="flex items-center gap-2">
                                {scenario.environmentType === 'standard-ssh' && <Server className="h-4 w-4" />}
                                {scenario.environmentType === 'multi-ssh' && <Terminal className="h-4 w-4" />}
                                {scenario.environmentType === 'system-console' && <Monitor className="h-4 w-4" />}
                                <span className="font-mono text-sm capitalize">
                                  {scenario.environmentType?.replace('-', ' ')}
                                </span>
                                {scenario.multiTerminal && (
                                  <Badge variant="outline" className="text-xs">
                                    <Users className="h-3 w-3 mr-1" />
                                    Multi
                                  </Badge>
                                )}
                              </div>
                            </td>
                            <td className="py-3">
                              <div className="flex items-center gap-1">
                                <FileText className="h-4 w-4 text-muted-foreground" />
                                <span className="font-mono text-sm">{scenario.steps?.length || 0}</span>
                              </div>
                            </td>
                            <td className="py-3">
                              <div className="flex items-center gap-2">
                                <Link to={`/admin/scenario/edit/${scenario.id}`}>
                                  <Button variant="outline" size="sm">
                                    <Edit className="h-4 w-4" />
                                  </Button>
                                </Link>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleDeleteScenario(scenario.id)}
                                  className="text-destructive hover:text-destructive"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {learningScenarios.length === 0 && (
                      <p className="text-center text-muted-foreground py-8">
                        No learning scenarios available. Create one to get started.
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Test Mode Scenarios */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Timer className="h-5 w-5" />
                    Test Mode Scenarios
                  </CardTitle>
                  <CardDescription>
                    Timed test scenarios for assessment and certification practice
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b text-left">
                          <th className="pb-3 font-mono text-sm font-semibold">Scenario Name</th>
                          <th className="pb-3 font-mono text-sm font-semibold">Mode</th>
                          <th className="pb-3 font-mono text-sm font-semibold">Difficulty</th>
                          <th className="pb-3 font-mono text-sm font-semibold">Environment</th>
                          <th className="pb-3 font-mono text-sm font-semibold">Steps</th>
                          <th className="pb-3 font-mono text-sm font-semibold">Time Limit</th>
                          <th className="pb-3 font-mono text-sm font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="space-y-2">
                        {testScenarios.map((scenario) => (
                          <tr key={scenario.id} className="border-b border-border/50 hover:bg-muted/30">
                            <td className="py-3">
                              <div>
                                <div className="font-semibold font-mono">{scenario.name}</div>
                                <div className="text-sm text-muted-foreground overflow-hidden"
                                     style={{
                                       display: '-webkit-box',
                                       WebkitLineClamp: 2,
                                       WebkitBoxOrient: 'vertical'
                                     }}>
                                  {scenario.description.length > 80
                                    ? `${scenario.description.substring(0, 80)}...`
                                    : scenario.description
                                  }
                                </div>
                              </div>
                            </td>
                            <td className="py-3">
                              <div className="flex items-center gap-2">
                                <Timer className="h-4 w-4 text-destructive" />
                                <span className="font-mono text-sm">
                                  {scenario.mode === 'learning' ? 'Learning' : 'Test'}
                                </span>
                              </div>
                            </td>
                            <td className="py-3">
                              <Badge
                                variant="destructive"
                                className="font-mono text-xs"
                              >
                                {scenario.difficulty}
                              </Badge>
                            </td>
                            <td className="py-3">
                              <div className="flex items-center gap-2">
                                {scenario.environmentType === 'standard-ssh' && <Server className="h-4 w-4" />}
                                {scenario.environmentType === 'multi-ssh' && <Terminal className="h-4 w-4" />}
                                {scenario.environmentType === 'system-console' && <Monitor className="h-4 w-4" />}
                                <span className="font-mono text-sm capitalize">
                                  {scenario.environmentType?.replace('-', ' ')}
                                </span>
                                {scenario.multiTerminal && (
                                  <Badge variant="outline" className="text-xs">
                                    <Users className="h-3 w-3 mr-1" />
                                    Multi
                                  </Badge>
                                )}
                              </div>
                            </td>
                            <td className="py-3">
                              <div className="flex items-center gap-1">
                                <FileText className="h-4 w-4 text-muted-foreground" />
                                <span className="font-mono text-sm">{scenario.steps?.length || 0}</span>
                              </div>
                            </td>
                            <td className="py-3">
                              <div className="flex items-center gap-1">
                                <Clock className="h-4 w-4 text-muted-foreground" />
                                <span className="font-mono text-sm">{scenario.timeLimit}min</span>
                              </div>
                            </td>
                            <td className="py-3">
                              <div className="flex items-center gap-2">
                                <Link to={`/admin/scenario/edit/${scenario.id}`}>
                                  <Button variant="outline" size="sm">
                                    <Edit className="h-4 w-4" />
                                  </Button>
                                </Link>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleDeleteScenario(scenario.id)}
                                  className="text-destructive hover:text-destructive"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {testScenarios.length === 0 && (
                      <p className="text-center text-muted-foreground py-8">
                        No test scenarios available. Create one to get started.
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </>
        )}
      </main>
    </div>
  );
};