/**
 * @file app/dashboard/tasks/page.tsx
 * @description Página completa de gestión de tareas
 */

'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ModulePage } from '@/components/ModulePage';
import { CreateTaskModal } from '@/components/tasks/CreateTaskModal';
import { TaskCard } from '@/components/tasks/TaskCard';
import { KanbanView } from '@/components/tasks/KanbanView';
import { AgendaView } from '@/components/tasks/AgendaView';
import { CalendarView } from '@/components/tasks/CalendarView';
import { TableView } from '@/components/tasks/TableView';
import { TaskFilters } from '@/components/tasks/TaskFilters';
import { useTasksAdvanced } from '@/hooks/useTasksAdvanced';
import { Plus, Search, Filter, LayoutList, LayoutGrid, Calendar, Table2 } from 'lucide-react';
import type { Task, TaskStatus, TaskPriority, TaskType } from '@/types';

export default function TasksPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'kanban' | 'agenda' | 'calendar' | 'table'>('list');
  const [filters, setFilters] = useState<{
    status?: TaskStatus[];
    priority?: TaskPriority[];
    type?: TaskType[];
  }>({});
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const { tasks, stats, loading, error, createTask, updateTask, deleteTask, completeTask, filterTasks } =
    useTasksAdvanced();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  const handleCreateTask = async (taskData: any) => {
    try {
      if (editingTask) {
        await updateTask(editingTask.id, taskData);
        setEditingTask(null);
      } else {
        await createTask(taskData);
      }
      setIsModalOpen(false);
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const handleCompleteTask = async (taskId: string) => {
    try {
      await completeTask(taskId);
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    if (confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
      try {
        await deleteTask(taskId);
      } catch (err) {
        console.error('Error:', err);
      }
    }
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilters =
      (!filters.status || filters.status.includes(task.status)) &&
      (!filters.priority || filters.priority.includes(task.priority)) &&
      (!filters.type || filters.type.includes(task.type));

    return matchesSearch && matchesFilters;
  });

  return (
    <ModulePage
      title="Tareas"
      description="Gestiona todas tus tareas, proyectos y objetivos en un solo lugar"
      icon="✓"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        {/* KPI Cards */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {/* Total */}
          <motion.div
            whileHover={{ scale: 1.02, y: -4 }}
            className="bg-gradient-to-br from-blue-500/15 to-cyan-500/15 border-2 border-blue-400/40 backdrop-blur-sm rounded-2xl p-6"
          >
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wide mb-2">Total</h3>
            <p className="text-4xl font-bold text-foreground">{stats.total}</p>
            <p className="text-xs text-muted-foreground mt-2">Tareas en total</p>
          </motion.div>

          {/* Pendientes */}
          <motion.div
            whileHover={{ scale: 1.02, y: -4 }}
            className="bg-gradient-to-br from-yellow-500/15 to-orange-500/15 border-2 border-yellow-400/40 backdrop-blur-sm rounded-2xl p-6"
          >
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wide mb-2">Pendientes</h3>
            <p className="text-4xl font-bold text-foreground">{stats.pending}</p>
            <p className="text-xs text-muted-foreground mt-2">Tareas pendientes</p>
          </motion.div>

          {/* En Progreso */}
          <motion.div
            whileHover={{ scale: 1.02, y: -4 }}
            className="bg-gradient-to-br from-purple-500/15 to-pink-500/15 border-2 border-purple-400/40 backdrop-blur-sm rounded-2xl p-6"
          >
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wide mb-2">En Progreso</h3>
            <p className="text-4xl font-bold text-foreground">{stats.inProgress}</p>
            <p className="text-xs text-muted-foreground mt-2">Tareas en ejecución</p>
          </motion.div>

          {/* Completadas */}
          <motion.div
            whileHover={{ scale: 1.02, y: -4 }}
            className="bg-gradient-to-br from-green-500/15 to-emerald-500/15 border-2 border-green-400/40 backdrop-blur-sm rounded-2xl p-6"
          >
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wide mb-2">Completadas</h3>
            <p className="text-4xl font-bold text-foreground">{stats.completed}</p>
            <p className="text-xs text-muted-foreground mt-2">Tareas finalizadas</p>
          </motion.div>

          {/* Vencidas */}
          <motion.div
            whileHover={{ scale: 1.02, y: -4 }}
            className="bg-gradient-to-br from-red-500/15 to-rose-500/15 border-2 border-red-400/40 backdrop-blur-sm rounded-2xl p-6"
          >
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wide mb-2">Vencidas</h3>
            <p className="text-4xl font-bold text-foreground">{stats.overdue}</p>
            <p className="text-xs text-muted-foreground mt-2">Tareas atrasadas</p>
          </motion.div>
        </motion.div>

        {/* Controles y barra de búsqueda */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between"
        >
          {/* Búsqueda */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar tareas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-800/30 border border-border/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-foreground placeholder-muted-foreground"
            />
          </div>

          {/* Botones de control */}
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 bg-slate-700/30 hover:bg-slate-700/50 border border-border/40 text-foreground rounded-lg transition-colors"
            >
              <Filter className="w-4 h-4" />
              Filtros
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-500/30 hover:bg-blue-500/40 border border-blue-500/40 text-blue-300 rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              Nueva Tarea
            </motion.button>
          </div>
        </motion.div>

        {/* Vista selectora */}
        <motion.div variants={itemVariants} className="flex gap-2 border-b border-border/20">
          {(['list', 'kanban', 'agenda', 'calendar', 'table'] as const).map((mode) => (
            <motion.button
              key={mode}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setViewMode(mode)}
              className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors capitalize ${
                viewMode === mode
                  ? 'border-blue-500 text-blue-400'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {mode === 'list' && <LayoutList className="w-4 h-4" />}
              {mode === 'kanban' && <LayoutGrid className="w-4 h-4" />}
              {mode === 'agenda' && <LayoutList className="w-4 h-4" />}
              {mode === 'calendar' && <Calendar className="w-4 h-4" />}
              {mode === 'table' && <Table2 className="w-4 h-4" />}
              {mode}
            </motion.button>
          ))}
        </motion.div>

        {/* Filtros */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              variants={itemVariants}
            >
              <TaskFilters filters={filters} setFilters={setFilters} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Contenido principal por vista */}
        <motion.div variants={itemVariants} className="space-y-4">
          {loading && (
            <div className="flex items-center justify-center py-12">
              <p className="text-muted-foreground">Cargando tareas...</p>
            </div>
          )}

          {error && (
            <div className="bg-red-500/10 border border-red-500/40 rounded-lg p-4">
              <p className="text-red-400">{error}</p>
            </div>
          )}

          {!loading && filteredTasks.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-gradient-to-br from-slate-700/20 to-slate-600/20 border-2 border-dashed border-border/40 rounded-2xl p-12 text-center"
            >
              <div className="text-5xl mb-4">📝</div>
              <h3 className="text-xl font-bold text-foreground mb-2">Sin tareas</h3>
              <p className="text-muted-foreground mb-6">Crea tu primera tarea para empezar</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500/30 hover:bg-blue-500/40 border border-blue-500/40 text-blue-300 rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
                Crear Tarea
              </motion.button>
            </motion.div>
          )}

          {!loading && filteredTasks.length > 0 && (
            <AnimatePresence mode="wait">
              {viewMode === 'list' && (
                <motion.div
                  key="list"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-3"
                >
                  {filteredTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onComplete={() => handleCompleteTask(task.id)}
                      onEdit={() => handleEditTask(task)}
                      onDelete={() => handleDeleteTask(task.id)}
                    />
                  ))}
                </motion.div>
              )}

              {viewMode === 'kanban' && (
                <motion.div key="kanban" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <KanbanView
                    tasks={filteredTasks}
                    onUpdateTask={updateTask}
                    onDeleteTask={deleteTask}
                    onEditTask={handleEditTask}
                    isLoading={loading}
                  />
                </motion.div>
              )}

              {viewMode === 'agenda' && (
                <motion.div key="agenda" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <AgendaView
                    tasks={filteredTasks}
                    onUpdateTask={updateTask}
                    onDeleteTask={deleteTask}
                    onEditTask={handleEditTask}
                    isLoading={loading}
                  />
                </motion.div>
              )}

              {viewMode === 'calendar' && (
                <motion.div key="calendar" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <CalendarView
                    tasks={filteredTasks}
                    onUpdateTask={updateTask}
                    onDeleteTask={deleteTask}
                    onEditTask={handleEditTask}
                    isLoading={loading}
                  />
                </motion.div>
              )}

              {viewMode === 'table' && (
                <motion.div key="table" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <TableView
                    tasks={filteredTasks}
                    onUpdateTask={updateTask}
                    onDeleteTask={deleteTask}
                    onEditTask={handleEditTask}
                    isLoading={loading}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </motion.div>
      </motion.div>

      {/* Modal de crear/editar tarea */}
      <CreateTaskModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleCreateTask}
        initialData={editingTask || undefined}
      />
    </ModulePage>
  );
}
