import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { DragDropContext } from '@hello-pangea/dnd';
import { useAuth } from '@/contexts/AuthContext';
import { useTasks } from '@/contexts/TaskContext';
import Header from '@/components/Header';
import TaskColumn from '@/components/TaskColumn';
import TaskForm from '@/components/TaskForm';

const Home = () => {
  const { isAuthenticated } = useAuth();
  const { tasks, addTask, updateTask, deleteTask, moveTask } = useTasks();

  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(undefined);
  const [formMode, setFormMode] = useState('add');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter tasks based on search query and status
  const filteredTasks = tasks.filter(task => 
    task.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    task.description.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const todoTasks = filteredTasks.filter(task => task.status === 'todo');
  const doingTasks = filteredTasks.filter(task => task.status === 'doing');
  const doneTasks = filteredTasks.filter(task => task.status === 'done');

  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }

  const handleOpenAddTaskForm = () => {
    setFormMode('add');
    setEditingTask(undefined);
    setIsTaskFormOpen(true);
  };

  const handleOpenEditTaskForm = (task) => {
    setFormMode('edit');
    setEditingTask(task);
    setIsTaskFormOpen(true);
  };

  const handleAddTask = (taskData) => {
    addTask(taskData);
  };

  const handleUpdateTask = (taskData) => {
    if (editingTask) {
      updateTask(editingTask.id, taskData);
    }
  };

  const handleDragEnd = (result) => {
    const { destination, source, draggableId } = result;

    // If there's no destination or the item is dropped in the same place
    if (!destination || 
        (destination.droppableId === source.droppableId && 
         destination.index === source.index)) {
      return;
    }

    // If the destination column is different than the source column
    if (destination.droppableId !== source.droppableId) {
      // Move the task to the new status
      moveTask(draggableId, destination.droppableId);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header 
        onAddTask={handleOpenAddTaskForm}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      
      <main className="flex-grow p-6">
        <div className="container mx-auto">
          <DragDropContext onDragEnd={handleDragEnd}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <TaskColumn
                id="todo"
                title="To Do"
                tasks={todoTasks}
                onEditTask={handleOpenEditTaskForm}
                onDeleteTask={deleteTask}
              />
              <TaskColumn
                id="doing"
                title="Doing"
                tasks={doingTasks}
                onEditTask={handleOpenEditTaskForm}
                onDeleteTask={deleteTask}
              />
              <TaskColumn
                id="done"
                title="Done"
                tasks={doneTasks}
                onEditTask={handleOpenEditTaskForm}
                onDeleteTask={deleteTask}
              />
            </div>
          </DragDropContext>
        </div>
      </main>
      
      <TaskForm
        open={isTaskFormOpen}
        onClose={() => setIsTaskFormOpen(false)}
        onSubmit={formMode === 'add' ? handleAddTask : handleUpdateTask}
        initialTask={editingTask}
        mode={formMode}
      />
    </div>
  );
};

export default Home;