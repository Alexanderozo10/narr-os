/**
 * @file CalendarSettings.tsx
 * @description Calendar settings component for configuration
 */

'use client';

import React, { useState } from 'react';
import { CalendarSettings as CalendarSettingsType } from '@/types';
import { Button } from '@/components/ui';

interface CalendarSettingsProps {
  settings: CalendarSettingsType | null;
  onSave: (settings: Partial<Omit<CalendarSettingsType, 'userId' | 'createdAt' | 'updatedAt'>>) => Promise<void>;
  isLoading?: boolean;
}

export function CalendarSettings({
  settings,
  onSave,
  isLoading = false,
}: CalendarSettingsProps) {
  const [formData, setFormData] = useState(
    settings || {
      weekStartDay: 1,
      defaultEventDuration: 60,
      defaultReminder: 30,
      workHoursStart: '09:00',
      workHoursEnd: '18:00',
      timezone: 'America/Bogota',
      theme: 'dark' as const,
      timeFormat: '24h' as const,
      dateFormat: 'dd/MM/yyyy',
    }
  );

  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (
    field: keyof Omit<CalendarSettingsType, 'userId' | 'createdAt' | 'updatedAt'>,
    value: any
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsSaving(true);
      await onSave(formData);
    } finally {
      setIsSaving(false);
    }
  };

  const timezones = [
    'America/Bogota',
    'America/New_York',
    'America/Los_Angeles',
    'Europe/London',
    'Europe/Paris',
    'Asia/Tokyo',
    'Asia/Shanghai',
    'Australia/Sydney',
    'UTC',
  ];

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">
          Configuración del Calendario
        </h2>
        <p className="text-muted-foreground">
          Personaliza tu experiencia de calendario
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Date and Time Settings */}
        <section className="bg-card rounded-lg border border-border p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Fecha y Hora
          </h3>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Inicio de semana
                </label>
                <select
                  value={formData.weekStartDay}
                  onChange={(e) =>
                    handleChange('weekStartDay', parseInt(e.target.value) as 0 | 1)
                  }
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value={0}>Domingo</option>
                  <option value={1}>Lunes</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Formato de hora
                </label>
                <select
                  value={formData.timeFormat}
                  onChange={(e) =>
                    handleChange(
                      'timeFormat',
                      e.target.value as '12h' | '24h'
                    )
                  }
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="12h">12 horas (AM/PM)</option>
                  <option value="24h">24 horas</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Zona horaria
              </label>
              <select
                value={formData.timezone}
                onChange={(e) => handleChange('timezone', e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {timezones.map((tz) => (
                  <option key={tz} value={tz}>
                    {tz}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Formato de fecha
              </label>
              <input
                type="text"
                value={formData.dateFormat}
                onChange={(e) =>
                  handleChange('dateFormat', e.target.value)
                }
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="dd/MM/yyyy"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Ej: dd/MM/yyyy, MM/dd/yyyy, yyyy-MM-dd
              </p>
            </div>
          </div>
        </section>

        {/* Work Hours */}
        <section className="bg-card rounded-lg border border-border p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Horario de trabajo
          </h3>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Hora de inicio
                </label>
                <input
                  type="time"
                  value={formData.workHoursStart}
                  onChange={(e) =>
                    handleChange('workHoursStart', e.target.value)
                  }
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Hora de fin
                </label>
                <input
                  type="time"
                  value={formData.workHoursEnd}
                  onChange={(e) =>
                    handleChange('workHoursEnd', e.target.value)
                  }
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <p className="text-xs text-muted-foreground">
              Estos horarios ayudan a visualizar mejor tu disponibilidad en el calendario
            </p>
          </div>
        </section>

        {/* Event Defaults */}
        <section className="bg-card rounded-lg border border-border p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Valores por defecto
          </h3>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Duración de evento (minutos)
                </label>
                <input
                  type="number"
                  min="15"
                  max="480"
                  step="15"
                  value={formData.defaultEventDuration}
                  onChange={(e) =>
                    handleChange('defaultEventDuration', parseInt(e.target.value))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Recordatorio por defecto (minutos)
                </label>
                <select
                  value={formData.defaultReminder}
                  onChange={(e) =>
                    handleChange('defaultReminder', parseInt(e.target.value))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value={0}>Sin recordatorio</option>
                  <option value={5}>5 minutos antes</option>
                  <option value={15}>15 minutos antes</option>
                  <option value={30}>30 minutos antes</option>
                  <option value={60}>1 hora antes</option>
                  <option value={1440}>1 día antes</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* Theme */}
        <section className="bg-card rounded-lg border border-border p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Apariencia
          </h3>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Tema
            </label>
            <div className="flex gap-4">
              {['light', 'dark'].map((theme) => (
                <label
                  key={theme}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="theme"
                    value={theme}
                    checked={formData.theme === theme}
                    onChange={(e) =>
                      handleChange('theme', e.target.value as 'light' | 'dark')
                    }
                    className="rounded"
                  />
                  <span className="text-sm text-foreground capitalize">
                    {theme === 'light' ? 'Claro' : 'Oscuro'}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </section>

        {/* Submit */}
        <div className="flex gap-3 pt-6 border-t border-border">
          <Button
            type="submit"
            disabled={isLoading || isSaving}
            className="w-full"
          >
            {isSaving ? 'Guardando...' : 'Guardar cambios'}
          </Button>
        </div>
      </form>
    </div>
  );
}
