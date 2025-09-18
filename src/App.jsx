import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation.jsx';
import { Dashboard } from './components/Dashboard.jsx';
import { ActivityList } from './components/ActivityList.jsx';
import { StatsView } from './components/StatsView.jsx';
import { ActivityForm } from './components/ActivityForm.jsx';
import { loadActivities, addActivity, updateActivity, deleteActivity } from './utils/storage.jsx';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [activities, setActivities] = useState([]);
  const [showActivityForm, setShowActivityForm] = useState(false);
  const [editingActivity, setEditingActivity] = useState(undefined);

  useEffect(() => {
    setActivities(loadActivities());
  }, []);

  const handleAddActivity = () => {
    setEditingActivity(undefined);
    setShowActivityForm(true);
  };

  const handleEditActivity = (activity) => {
    setEditingActivity(activity);
    setShowActivityForm(true);
  };

  const handleSaveActivity = (activity) => {
    if (editingActivity) {
      const updatedActivities = updateActivity(activity);
      setActivities(updatedActivities);
    } else {
      const updatedActivities = addActivity(activity);
      setActivities(updatedActivities);
    }
    setShowActivityForm(false);
    setEditingActivity(undefined);
  };

  const handleDeleteActivity = (activityId) => {
    if (window.confirm('Are you sure you want to delete this activity?')) {
      const updatedActivities = deleteActivity(activityId);
      setActivities(updatedActivities);
    }
  };

  const handleCancelForm = () => {
    setShowActivityForm(false);
    setEditingActivity(undefined);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation
        currentView={currentView}
        onViewChange={setCurrentView}
        onAddActivity={handleAddActivity}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'dashboard' && (
          <Dashboard
            activities={activities}
            onEditActivity={handleEditActivity}
            onDeleteActivity={handleDeleteActivity}
          />
        )}
        
        {currentView === 'activities' && (
          <ActivityList
            activities={activities}
            onEditActivity={handleEditActivity}
            onDeleteActivity={handleDeleteActivity}
          />
        )}
        
        {currentView === 'stats' && (
          <StatsView activities={activities} />
        )}
      </main>

      {showActivityForm && (
        <ActivityForm
          activity={editingActivity}
          onSave={handleSaveActivity}
          onCancel={handleCancelForm}
        />
      )}
    </div>
  );
}

export default App;