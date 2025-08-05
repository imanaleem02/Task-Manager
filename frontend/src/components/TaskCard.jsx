import React from 'react';
import { Draggable } from '@hello-pangea/dnd';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Pencil, Trash2 } from 'lucide-react';

const priorityLabels = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
};

const TaskCard = ({ task, index, onEdit, onDelete }) => {
  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`task-card bg-white rounded-lg border p-4 mb-3 shadow-sm ${
            snapshot.isDragging ? 'shadow-lg' : ''
          }`}
          style={{
            ...provided.draggableProps.style,
            opacity: snapshot.isDragging ? 0.8 : 1,
          }}
        >
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-start">
              <h3 className="font-semibold text-lg">{task.title}</h3>
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-gray-500 hover:text-primary"
                  onClick={() => onEdit(task)}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-gray-500 hover:text-destructive"
                  onClick={() => onDelete(task.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            {task.description && (
              <p className="text-sm text-gray-600">{task.description}</p>
            )}
            
            <div className="flex justify-between items-center mt-3 text-xs">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full priority-${task.priority}`}>
                {priorityLabels[task.priority]}
              </span>
              
              {task.dueDate && (
                <span className="text-gray-500">
                  Due {format(new Date(task.dueDate), 'MMM d, yyyy')}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default TaskCard;
