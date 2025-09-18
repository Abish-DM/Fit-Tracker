import React, { useState, useEffect } from 'react';
import { loadActivities } from '../utils/storage.jsx';
import { calculateActivityStats } from '../utils/statsCalculator.jsx';
import { StatsCard } from './StatsCard.jsx';
import { ActivityCard } from './ActivityCard.jsx';
import { Clock, MapPin, Zap, Activity as ActivityIcon, Calendar, TrendingUp } from 'lucide-react';

export const Dashboard = ({ activities, onEditActivity, onDeleteActivity }) => {
  const [recentActivities, setRecentActivities] = useState([]);
  const [stats, setStats] = useState(calculateActivityStats([]));

  useEffect(() => {
    const allActivities = loadActivities();
    const recent = allActivities
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 6);
    
    setRecentActivities(recent);
    setStats(calculateActivityStats(allActivities));
  }, [activities]);

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    
    if (hours === 0) {
      return `${remainingMinutes}m`;
    }
    
    return remainingMinutes === 0 ? `${hours}h` : `${hours}h ${remainingMinutes}m`;
  };

  const getTodaysActivities = () => {
    const today = new Date().toISOString().split('T')[0];
    return activities.filter(activity => activity.date === today);
  };

  const todaysActivities = getTodaysActivities();

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Welcome to Your Fitness Dashboard</h1>
        <p className="text-blue-100 text-lg">
          Track your progress, achieve your goals, and stay motivated on your fitness journey.
        </p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="text-2xl font-bold">{todaysActivities.length}</div>
            <div className="text-blue-100">Activities Today</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="text-2xl font-bold">
              {formatDuration(todaysActivities.reduce((sum, a) => sum + a.duration, 0))}
            </div>
            <div className="text-blue-100">Time Today</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="text-2xl font-bold">{stats.totalActivities}</div>
            <div className="text-blue-100">Total Activities</div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Duration"
          value={formatDuration(stats.totalDuration)}
          subtitle="All time"
          icon={Clock}
          color="blue"
        />
        <StatsCard
          title="Total Distance"
          value={`${stats.totalDistance.toFixed(1)} km`}
          subtitle="All time"
          icon={MapPin}
          color="emerald"
        />
        <StatsCard
          title="Calories Burned"
          value={stats.totalCalories.toLocaleString()}
          subtitle="All time"
          icon={Zap}
          color="orange"
        />
        <StatsCard
          title="Average Duration"
          value={formatDuration(Math.round(stats.averageDuration))}
          subtitle="Per activity"
          icon={TrendingUp}
          color="purple"
        />
      </div>

      {/* Activity Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Calendar className="text-blue-500" size={20} />
            Activity Insights
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Most Active Day</span>
              <span className="font-medium text-gray-800">
                {stats.mostActiveDay || 'No data'}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Favorite Activity</span>
              <span className="font-medium text-gray-800 capitalize">
                {stats.favoriteActivity}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">This Week</span>
              <span className="font-medium text-gray-800">
                {activities.filter(a => {
                  const activityDate = new Date(a.date);
                  const weekAgo = new Date();
                  weekAgo.setDate(weekAgo.getDate() - 7);
                  return activityDate >= weekAgo;
                }).length} activities
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <ActivityIcon className="text-emerald-500" size={20} />
            Quick Stats
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Activities This Month</span>
              <span className="font-medium text-gray-800">
                {activities.filter(a => {
                  const activityDate = new Date(a.date);
                  const currentMonth = new Date().getMonth();
                  const currentYear = new Date().getFullYear();
                  return activityDate.getMonth() === currentMonth && 
                         activityDate.getFullYear() === currentYear;
                }).length}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Longest Session</span>
              <span className="font-medium text-gray-800">
                {activities.length > 0 
                  ? formatDuration(Math.max(...activities.map(a => a.duration)))
                  : '0m'
                }
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Total Sessions</span>
              <span className="font-medium text-gray-800">
                {stats.totalActivities}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-800">Recent Activities</h2>
          <span className="text-sm text-gray-500">Last 6 activities</span>
        </div>
        
        {recentActivities.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-12 text-center border border-gray-100">
            <ActivityIcon size={48} className="text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-800 mb-2">No Activities Yet</h3>
            <p className="text-gray-500">Start tracking your fitness journey by adding your first activity!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentActivities.map((activity) => (
              <ActivityCard
                key={activity.id}
                activity={activity}
                onEdit={onEditActivity}
                onDelete={onDeleteActivity}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};