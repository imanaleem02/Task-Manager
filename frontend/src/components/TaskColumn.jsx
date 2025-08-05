import React from 'react';
import { Droppable } from '@hello-pangea/dnd';
import TaskCard from './TaskCard';

const TaskColumn = ({ id, title, tasks, onEditTask, onDeleteTask }) => {
  return (
    <div className={`task-column task-column-${id} flex flex-col`}>
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-bold text-xl">{title}</h2>
        <div className="bg-gray-200 text-gray-700 px-2 py-1 rounded-full text-xs font-medium">
          {tasks.length}
        </div>
      </div>
      
      <Droppable droppableId={id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`flex-1 ${
              snapshot.isDraggingOver ? 'bg-gray-50' : ''
            } transition-colors duration-200 rounded-md min-h-[200px]`}
          >
            {tasks.map((task, index) => (
              <TaskCard
                key={task.id}
                task={task}
                index={index}
                onEdit={onEditTask}
                onDelete={onDeleteTask}
              />
            ))}
            {provided.placeholder}
            
            {tasks.length === 0 && (
              <div className="text-center py-8 px-4 border-2 border-dashed border-gray-200 rounded-md">
                <p className="text-gray-400">No tasks here</p>
                <p className="text-gray-400 text-sm">Drag and drop tasks here</p>
              </div>
            )}
          </div>
        )}
      </Droppable>
    </div>
  );
};

export default TaskColumn;