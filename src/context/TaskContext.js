import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const storedTasks = await AsyncStorage.getItem('tasks');
        if (storedTasks) setTasks(JSON.parse(storedTasks));
      } catch (error) {
        console.error('Error loading data:', error);
      }
    };
    loadData();
  }, []);

  const saveTasks = async (newTasks) => {
    try {
      await AsyncStorage.setItem('tasks', JSON.stringify(newTasks));
      setTasks(newTasks);
    } catch (error) {
      console.error('Error saving tasks:', error);
    }
  };

  const addTask = ({ description, date }) => {
    const newTask = {
      id: Date.now().toString(),
      description: description.trim(),
      date: date || new Date().toISOString().split('T')[0],
    };
    const updatedTasks = [...tasks, newTask];
    saveTasks(updatedTasks);
  };

  const deleteTask = (taskIds) => {
    const idsToDelete = Array.isArray(taskIds) ? taskIds : [taskIds];
    const updatedTasks = tasks.filter((task) => !idsToDelete.includes(task.id));
    saveTasks(updatedTasks);
  };

  const editTask = (taskId, description, date) => {
    const updatedTasks = tasks.map((task) =>
      task.id === taskId
        ? { ...task, description: description.trim(), date }
        : task
    );
    saveTasks(updatedTasks);
  };

  return (
    <TaskContext.Provider 
      value={{ 
        tasks, 
        addTask, 
        deleteTask, 
        editTask, 
        setTasks,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};
