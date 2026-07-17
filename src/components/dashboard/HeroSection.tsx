/**
 * @file HeroSection.tsx
 * @description Hero principal enriquecido del Dashboard
 * Muestra saludo dinámico, fecha, hora, frase motivacional y estado del día
 */

'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  userName?: string;
  tasksCount?: number;
  meetingsCount?: number;
  habitsCount?: number;
  lifeScore?: number;
  balancePositive?: boolean;
}

const MOTIVATIONAL_PHRASES = [
  '✨ Cada día es una nueva oportunidad',
  '🚀 Tu potencial es ilimitado',
  '💪 Hoy es tu día para brillar',
  '🎯 Enfócate en lo importante',
  '🌟 Eres más fuerte de lo que crees',
  '📈 El progreso es progreso',
  '🔥 Hoy vas a lograrlo',
  '💎 Eres extraordinario',
  '🌈 Las limitaciones son solo percepciones',
  '⚡ Tu determinación es tu poder',
];

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Buenos días';
  if (hour < 18) return 'Buenas tardes';
  return 'Buenas noches';
};

const getFormattedDate = () => {
  const date = new Date();
  const options: Intl.DateTimeFormatOptions = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };
  return date.toLocaleDateString('es-ES', options);
};

export function HeroSection({
  userName = 'Usuario',
  tasksCount = 0,
  meetingsCount = 0,
  habitsCount = 0,
  lifeScore = 0,
  balancePositive = false,
}: HeroSectionProps) {
  const [time, setTime] = useState<string>('');
  const [greeting, setGreeting] = useState<string>('');
  const [motivationalPhrase, setMotivationalPhrase] = useState<string>('');

  useEffect(() => {
    // Saludo dinámico
    setGreeting(getGreeting());

    // Frase motivacional aleatoria
    const randomPhrase =
      MOTIVATIONAL_PHRASES[Math.floor(Math.random() * MOTIVATIONAL_PHRASES.length)];
    setMotivationalPhrase(randomPhrase);

    // Actualizar hora en tiempo real
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  return (
    <motion.div
      variants={itemVariants}
      className="bg-gradient-to-br from-blue-500/20 via-cyan-500/15 to-indigo-500/20 border-2 border-blue-400/30 backdrop-blur-sm rounded-2xl p-8"
    >
      <div className="space-y-6">
        {/* Saludo y nombre */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent mb-2">
            {greeting}, {userName} 👋
          </h1>
          <p className="text-muted-foreground text-lg">{motivationalPhrase}</p>
        </div>

        {/* Fecha y Hora */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center gap-3 text-muted-foreground">
            <Calendar className="w-5 h-5 text-blue-400" />
            <span className="capitalize">{getFormattedDate()}</span>
          </div>
          <div className="flex items-center gap-3 text-muted-foreground">
            <Clock className="w-5 h-5 text-cyan-400" />
            <span className="font-mono text-lg">{time}</span>
          </div>
        </div>

        {/* Estado del día */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 pt-4 border-t border-blue-400/20">
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">{tasksCount}</p>
            <p className="text-xs text-muted-foreground">Tareas</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">{meetingsCount}</p>
            <p className="text-xs text-muted-foreground">Reuniones</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">{habitsCount}</p>
            <p className="text-xs text-muted-foreground">Hábitos</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">{lifeScore}</p>
            <p className="text-xs text-muted-foreground">Life Score</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 h-8 mb-1">
              <Sparkles className="w-5 h-5 text-green-400" />
            </div>
            <p className="text-xs text-muted-foreground">
              {balancePositive ? 'Balance +' : 'Balance -'}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
