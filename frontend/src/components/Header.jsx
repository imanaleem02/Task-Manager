import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, LogOut, Plus } from 'lucide-react';

const Header = ({ onAddTask, searchQuery, setSearchQuery }) => {
  const { user, logout } = useAuth();
  
  const getInitial = () => {
    if (user?.name) {
      return user.name.charAt(0).toUpperCase();
    }
    return '?';
  };
  
  return (
    <header className="bg-white shadow-sm py-4 px-6">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center">
          <h1 className="text-2xl font-bold text-primary">Task Manager</h1>
        </div>
        
        <div className="flex-1 max-w-md mx-4">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Search tasks..."
              className="pl-8"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <Button 
            onClick={onAddTask} 
            className="flex gap-2 items-center bg-primary hover:bg-primary/90"
          >
            <Plus className="h-4 w-4" />
            Add Task
          </Button>
          
          <div className="flex items-center gap-4">
            <div className="avatar-circle">{getInitial()}</div>
            
            <Button variant="ghost" size="icon" onClick={logout} title="Logout">
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
