import { createContext, useState, useContext, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from './AuthContext';

const TaskContext = createContext(undefined);

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const { toast } = useToast();
  const { user } = useAuth();
  
  // Load tasks from localStorage when component mounts or user changes
  useEffect(() => {
    if (user) {
      const userTasks = JSON.parse(localStorage.getItem(`tasks_${user.email}`) || '[]');
      setTasks(userTasks);
    } else {
      setTasks([]);
    }
  }, [user]);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    if (user) {
      localStorage.setItem(`tasks_${user.email}`, JSON.stringify(tasks));
    }
  }, [tasks, user]);

  const addTask = (taskData) => {
    const newTask = {
      ...taskData,
      id: Date.now().toString(),
      createdAt: Date.now(),
    };

    setTasks(prevTasks => [...prevTasks, newTask]);
    
    toast({
      title: "Task added",
      description: `"${newTask.title}" has been added to your tasks`,
    });
  };

  const updateTask = (id, updates) => {
    setTasks(prevTasks => 
      prevTasks.map(task => 
        task.id === id ? { ...task, ...updates } : task
      )
    );

    toast({
      title: "Task updated",
      description: "The task has been updated successfully",
    });
  };

  const deleteTask = (id) => {
    const taskToDelete = tasks.find(task => task.id === id);
    
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
    
    toast({
      title: "Task deleted",
      description: taskToDelete 
        ? `"${taskToDelete.title}" has been deleted`
        : "Task has been deleted",
    });
  };
  
  const moveTask = (taskId, destination) => {
    setTasks(prevTasks => 
      prevTasks.map(task => 
        task.id === taskId ? { ...task, status: destination } : task
      )
    );

    toast({
      title: "Task moved",
      description: `Task moved to ${destination.charAt(0).toUpperCase() + destination.slice(1)}`,
    });
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, updateTask, deleteTask, moveTask }}>
      {children}
    </TaskContext.Provider>
  );
};