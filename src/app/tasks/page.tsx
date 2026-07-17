'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useTasks } from '@/hooks/useTasks';
import { useAuth } from '@/hooks/useAuth';
import type { Task } from '@/types';

const getProgressColor = (progress: number) => {
  if (progress === 0) return '#ef4444';
  if (progress < 33) return '#f97316';
  if (progress < 66) return '#f59e0b';
  if (progress < 100) return '#84cc16';
  return '#10b981';
};

const getProgressLabel = (progress: number) => {
  if (progress === 0) return '📋 Por empezar';
  if (progress < 33) return '🚀 Iniciado';
  if (progress < 66) return '⏳ En progreso';
  if (progress < 100) return '✨ Casi listo';
  return '✅ Completado';
};

export default function TasksPage() {
  const { user } = useAuth();
  const { tasks, loading: isLoading, error, getTasks: fetchTasks, createTask } = useTasks();
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    start_date: '',
    due_date: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim() || !user) {
      alert('Por favor completa el título');
      return;
    }

    setIsSubmitting(true);

    const newTask = await createTask({
      user_id: user.id,
      title: formData.title,
      description: formData.description || null,
      category_id: null,
      status_id: null,
      priority_id: null,
      assigned_to: null,
      due_date: formData.due_date || null,
      progress: 0,
    });

    if (newTask) {
      setFormData({ title: '', description: '', start_date: '', due_date: '' });
      setShowModal(false);
    }

    setIsSubmitting(false);
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <div className="text-white text-lg">⏳ Cargando tareas...</div>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <div
            className="text-red-600 dark:text-red-400 text-lg p-5 rounded-lg"
            style={{
              backgroundColor: '#fee2e2',
              color: '#991b1b',
              border: '2px solid #fecaca',
            }}
          >
            ❌ Error: {error}
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header con Botón */}
        <div
          style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '20px',
            padding: '40px',
            color: 'white',
            marginBottom: '40px',
            boxShadow: '0 10px 40px rgba(102, 126, 234, 0.2)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div>
            <h1 style={{ fontSize: '48px', fontWeight: 'bold', margin: 0, marginBottom: '10px' }}>
              📋 Mis Tareas
            </h1>
            <p style={{ fontSize: '18px', margin: 0, opacity: 0.9 }}>
              {tasks.length} tarea{tasks.length !== 1 ? 's' : ''} en total
            </p>
          </div>

          {/* Botón Crear Tarea */}
          <button
            onClick={() => setShowModal(true)}
            style={{
              backgroundColor: 'white',
              color: '#667eea',
              border: 'none',
              padding: '14px 28px',
              borderRadius: '12px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            ➕ Nueva Tarea
          </button>
        </div>

        {/* Stats */}
        {tasks.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '40px' }}>
            <div
              style={{
                backgroundColor: '#fff',
                borderRadius: '16px',
                padding: '30px',
                boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
                border: '2px solid #e5e7eb',
              }}
            >
              <div style={{ fontSize: '40px', marginBottom: '10px' }}>✅</div>
              <h3 style={{ margin: '0 0 5px 0', fontSize: '14px', color: '#6b7280', fontWeight: '600' }}>
                COMPLETADAS
              </h3>
              <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#10b981' }}>
                {tasks.filter((t) => t.progress === 100).length}
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#fff',
                borderRadius: '16px',
                padding: '30px',
                boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
                border: '2px solid #e5e7eb',
              }}
            >
              <div style={{ fontSize: '40px', marginBottom: '10px' }}>⏳</div>
              <h3 style={{ margin: '0 0 5px 0', fontSize: '14px', color: '#6b7280', fontWeight: '600' }}>
                EN PROGRESO
              </h3>
              <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#f59e0b' }}>
                {tasks.filter((t) => t.progress > 0 && t.progress < 100).length}
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#fff',
                borderRadius: '16px',
                padding: '30px',
                boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
                border: '2px solid #e5e7eb',
              }}
            >
              <div style={{ fontSize: '40px', marginBottom: '10px' }}>📋</div>
              <h3 style={{ margin: '0 0 5px 0', fontSize: '14px', color: '#6b7280', fontWeight: '600' }}>
                POR HACER
              </h3>
              <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#ef4444' }}>
                {tasks.filter((t) => t.progress === 0).length}
              </div>
            </div>
          </div>
        )}

        {/* Tasks List */}
        {tasks.length === 0 ? (
          <div
            style={{
              backgroundColor: '#fff',
              borderRadius: '16px',
              padding: '60px 30px',
              boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '64px', marginBottom: '20px' }}>🎉</div>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937', marginBottom: '10px' }}>
              No hay tareas
            </h2>
            <p style={{ fontSize: '16px', color: '#6b7280', marginBottom: '20px' }}>
              ¡Todos los días son un descanso! Crea una nueva tarea para comenzar.
            </p>
            <button
              onClick={() => setShowModal(true)}
              style={{
                backgroundColor: '#667eea',
                color: 'white',
                border: 'none',
                padding: '12px 28px',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
              }}
            >
              ➕ Crear Primera Tarea
            </button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
            {tasks.map((task: Task) => (
              <div
                key={task.id}
                style={{
                  backgroundColor: '#fff',
                  borderRadius: '16px',
                  padding: '24px',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
                  border: '2px solid #e5e7eb',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.08)';
                }}
              >
                <div
                  style={{
                    display: 'inline-block',
                    backgroundColor: '#f3f4f6',
                    padding: '6px 12px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: '600',
                    color: getProgressColor(task.progress),
                    marginBottom: '16px',
                  }}
                >
                  {getProgressLabel(task.progress)}
                </div>

                <h3
                  style={{
                    fontSize: '18px',
                    fontWeight: 'bold',
                    color: '#1f2937',
                    margin: '0 0 8px 0',
                    wordBreak: 'break-word',
                  }}
                >
                  {task.title}
                </h3>

                {task.description && (
                  <p style={{ fontSize: '14px', color: '#6b7280', margin: '8px 0', lineHeight: '1.5' }}>
                    {task.description}
                  </p>
                )}

                <div style={{ marginTop: '16px' }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '8px',
                    }}
                  >
                    <span style={{ fontSize: '12px', fontWeight: '600', color: '#6b7280' }}>Progreso</span>
                    <span style={{ fontSize: '12px', fontWeight: 'bold', color: getProgressColor(task.progress) }}>
                      {task.progress}%
                    </span>
                  </div>

                  <div
                    style={{
                      width: '100%',
                      height: '8px',
                      backgroundColor: '#e5e7eb',
                      borderRadius: '10px',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: `${task.progress}%`,
                        backgroundColor: getProgressColor(task.progress),
                        borderRadius: '10px',
                        transition: 'width 0.3s ease',
                      }}
                    />
                  </div>
                </div>

                {task.due_date && (
                  <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #e5e7eb' }}>
                    <span style={{ fontSize: '12px', color: '#6b7280' }}>
                      📅 {new Date(task.due_date).toLocaleDateString('es-MX', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
          }}
          onClick={() => setShowModal(false)}
        >
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '16px',
              padding: '40px',
              maxWidth: '500px',
              width: '90%',
              boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '20px', color: '#1f2937' }}>
              ➕ Nueva Tarea
            </h2>

            <form onSubmit={handleCreateTask}>
              {/* Title Input */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: '#374151' }}>
                  Título *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Ej: Completar proyecto NARR OS"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: '2px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '16px',
                    fontFamily: 'inherit',
                    boxSizing: 'border-box',
                    transition: 'border-color 0.3s',
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = '#667eea')}
                  onBlur={(e) => (e.currentTarget.style.borderColor = '#e5e7eb')}
                />
              </div>

              {/* Description Input */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: '#374151' }}>
                  Descripción
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Ej: Implementar la interfaz de tareas"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: '2px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '16px',
                    fontFamily: 'inherit',
                    minHeight: '100px',
                    boxSizing: 'border-box',
                    resize: 'vertical',
                    transition: 'border-color 0.3s',
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = '#667eea')}
                  onBlur={(e) => (e.currentTarget.style.borderColor = '#e5e7eb')}
                />
              </div>

              {/* Dates Row */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
                {/* Start Date */}
                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: '#374151' }}>
                    📅 Fecha Inicio
                  </label>
                  <input
                    type="date"
                    value={formData.start_date}
                    onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: '2px solid #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '16px',
                      fontFamily: 'inherit',
                      boxSizing: 'border-box',
                      transition: 'border-color 0.3s',
                    }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = '#667eea')}
                    onBlur={(e) => (e.currentTarget.style.borderColor = '#e5e7eb')}
                  />
                </div>

                {/* End Date */}
                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: '#374151' }}>
                    📅 Fecha Fin
                  </label>
                  <input
                    type="date"
                    value={formData.due_date}
                    onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: '2px solid #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '16px',
                      fontFamily: 'inherit',
                      boxSizing: 'border-box',
                      transition: 'border-color 0.3s',
                    }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = '#667eea')}
                    onBlur={(e) => (e.currentTarget.style.borderColor = '#e5e7eb')}
                  />
                </div>
              </div>

              {/* Buttons */}
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  style={{
                    padding: '12px 24px',
                    border: '2px solid #e5e7eb',
                    backgroundColor: 'white',
                    borderRadius: '8px',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    color: '#6b7280',
                    transition: 'all 0.3s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#f3f4f6';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'white';
                  }}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  style={{
                    padding: '12px 24px',
                    border: 'none',
                    backgroundColor: isSubmitting ? '#9ca3af' : '#667eea',
                    color: 'white',
                    borderRadius: '8px',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: isSubmitting ? 'not-allowed' : 'pointer',
                    transition: 'all 0.3s',
                  }}
                  onMouseEnter={(e) => {
                    if (!isSubmitting) e.currentTarget.style.backgroundColor = '#5568d3';
                  }}
                  onMouseLeave={(e) => {
                    if (!isSubmitting) e.currentTarget.style.backgroundColor = '#667eea';
                  }}
                >
                  {isSubmitting ? '⏳ Creando...' : '✅ Crear Tarea'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
