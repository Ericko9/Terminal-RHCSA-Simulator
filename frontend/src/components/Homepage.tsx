import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { ThemeToggle } from './ThemeToggle';
import { Terminal, BookOpen, Timer, Award } from 'lucide-react';

export const Homepage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20 relative">
      {/* Theme Toggle */}
      <div className="absolute top-6 right-6 z-10">
        <ThemeToggle />
      </div>

      {/* Main Content */}
      <div className="flex flex-col items-center justify-center min-h-screen px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Header */}
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Terminal className="h-12 w-12 text-primary" />
              <h1 className="text-5xl font-mono font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                RHCSA Simulator
              </h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Belajar administrasi sistem Linux melalui simulator terminal interaktif.
              Bagikan pengalaman saya dalam bentuk test dan latihan praktis.
            </p>
          </div>

          {/* Mode Selection Cards */}
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {/* Learning Mode */}
            <Card className="group hover:scale-105 transition-all duration-200 border-2 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 bg-card/50 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3 mb-2">
                  <BookOpen className="h-6 w-6 text-primary" />
                  <CardTitle className="text-2xl font-mono">Mode Belajar</CardTitle>
                </div>
                <CardDescription className="text-base">
                  Latihan bertahap dengan panduan dan penjelasan. Cocok untuk pemula dan pengembangan skill.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link to="/scenarios/learning">
                  <Button className="w-full bg-primary hover:bg-primary/90 font-mono text-lg py-6">
                    Mulai Belajar
                  </Button>
                </Link>
                <div className="mt-4 text-sm text-muted-foreground space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary/60 rounded-full"></div>
                    <span>Panduan interaktif</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary/60 rounded-full"></div>
                    <span>Tanpa batas waktu</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary/60 rounded-full"></div>
                    <span>Bisa coba berkali-kali</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Test Mode */}
            <Card className="group hover:scale-105 transition-all duration-200 border-2 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 bg-card/50 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3 mb-2">
                  <Timer className="h-6 w-6 text-primary" />
                  <CardTitle className="text-2xl font-mono">Mode Test</CardTitle>
                </div>
                <CardDescription className="text-base">
                  Latihan dengan batas waktu dan penilaian. Uji kemampuan dalam kondisi seperti ujian.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link to="/scenarios/test">
                  <Button className="w-full bg-destructive hover:bg-destructive/90 font-mono text-lg py-6">
                    Mulai Test
                  </Button>
                </Link>
                <div className="mt-4 text-sm text-muted-foreground space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-destructive/60 rounded-full"></div>
                    <span>Dengan batas waktu</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-destructive/60 rounded-full"></div>
                    <span>Sistem penilaian</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-destructive/60 rounded-full"></div>
                    <span>Evaluasi kelulusan</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Features */}
          <div className="mt-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <div className="flex flex-col items-center text-center space-y-3">
                <Terminal className="h-8 w-8 text-primary" />
                <h3 className="font-mono font-semibold">Simulator Terminal</h3>
                <p className="text-sm text-muted-foreground">
                  Pengalaman terminal Linux yang realistis untuk latihan praktis
                </p>
              </div>
              <div className="flex flex-col items-center text-center space-y-3">
                <BookOpen className="h-8 w-8 text-primary" />
                <h3 className="font-mono font-semibold">Berbagi Pengalaman</h3>
                <p className="text-sm text-muted-foreground">
                  Skenario berdasarkan pengalaman nyata dalam administrasi sistem
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};