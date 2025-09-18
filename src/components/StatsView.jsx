import React, { useState, useMemo } from 'react';
import { calculateMonthlyStats, calculateYearlyStats } from '../utils/statsCalculator.jsx';
import { StatsCard } from './StatsCard.jsx';
import { Clock, MapPin, Zap, Activity as ActivityIcon, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

export const StatsView = ({ activities }) => {
  const [viewType, setViewType] = useState('monthly');
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);

  const availableYears = useMemo(() => {
    const years = new Set();
    activities.forEach(activity => {
      years.add(new Date(activity.date).getFullYear());
    });
    return Array.from(years).sort((a, b) => b - a);
  }, [activities]);

  const monthlyStats = useMemo(() => {
    return calculateMonthlyStats(activities, selectedYear, selectedMonth);
  }, [activities, selectedYear, selectedMonth]);

  const yearlyStats = useMemo(() => {
    return calculateYearlyStats(activities, selectedYear);
  }, [activities, selectedYear]);

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    
    if (hours === 0) {
      return `${remainingMinutes}m`;
    }
    
    return remainingMinutes === 0 ? `${hours}h` : `${hours}h ${remainingMinutes}m`;
  };

  const navigateMonth = (direction) => {
    if (direction === 'prev') {
      if (selectedMonth === 1) {
        setSelectedMonth(12);
        setSelectedYear(selectedYear - 1);
      } else {
        setSelectedMonth(selectedMonth - 1);
      }
    } else {
      if (selectedMonth === 12) {
        setSelectedMonth(1);
        setSelectedYear(selectedYear + 1);
      } else {
        setSelectedMonth(selectedMonth + 1);
      }
    }
  };

  const getActivityTypeChart = () => {
    const stats = viewType === 'monthly' ? monthlyStats : yearlyStats;
    const total = Object.values(stats.activitiesByType).reduce((sum, count) => sum + count, 0);
    
    return Object.entries(stats.activitiesByType)
      .filter(([_, count]) => count > 0)
      .map(([type, count]) => ({
        type: type.charAt(0).toUpperCase() + type.slice(1),
        count,
        percentage: ((count / total) * 100).toFixed(1),
      }))
      .sort((a, b) => b.count - a.count);
  };

  const currentStats = viewType === 'monthly' ? monthlyStats : yearlyStats;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <h1 className="text-2xl font-bold text-gray-800">Statistics & Reports</h1>
        <div className="flex gap-2">
          <button
            onClick={() => setViewType('monthly')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              viewType === 'monthly'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setViewType('yearly')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              viewType === 'yearly'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Yearly
          </button>
        </div>
      </div>

      {/* Time Navigator */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
        <div className="flex items-center justify-between">
          {viewType === 'monthly' ? (
            <>
              <button
                onClick={() => navigateMonth('prev')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
              <h2 className="text-xl font-semibold text-gray-800">
                {monthlyStats.month} {selectedYear}
              </h2>
              <button
                onClick={() => navigateMonth('next')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setSelectedYear(selectedYear - 1)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
              <h2 className="text-xl font-semibold text-gray-800">
                {selectedYear}
              </h2>
              <button
                onClick={() => setSelectedYear(selectedYear + 1)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Activities"
          value={currentStats.totalActivities}
          subtitle={viewType === 'monthly' ? 'This month' : 'This year'}
          icon={ActivityIcon}
          color="blue"
        />
        <StatsCard
          title="Total Duration"
          value={formatDuration(currentStats.totalDuration)}
          subtitle={viewType === 'monthly' ? 'This month' : 'This year'}
          icon={Clock}
          color="emerald"
        />
        <StatsCard
          title="Total Distance"
          value={`${currentStats.totalDistance.toFixed(1)} km`}
          subtitle={viewType === 'monthly' ? 'This month' : 'This year'}
          icon={MapPin}
          color="orange"
        />
        <StatsCard
          title="Calories Burned"
          value={currentStats.totalCalories.toLocaleString()}
          subtitle={viewType === 'monthly' ? 'This month' : 'This year'}
          icon={Zap}
          color="purple"
        />
      </div>

      {/* Activity Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">Activity Breakdown</h3>
          {getActivityTypeChart().length === 0 ? (
            <div className="text-center py-8">
              <ActivityIcon size={48} className="text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No activities for this period</p>
            </div>
          ) : (
            <div className="space-y-4">
              {getActivityTypeChart().map((item, index) => (
                <div key={item.type} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-4 h-4 rounded-full ${
                        index % 4 === 0 ? 'bg-blue-500' :
                        index % 4 === 1 ? 'bg-emerald-500' :
                        index % 4 === 2 ? 'bg-orange-500' : 'bg-purple-500'
                      }`}
                    />
                    <span className="text-gray-700 font-medium">{item.type}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-gray-800">{item.count}</div>
                    <div className="text-sm text-gray-500">{item.percentage}%</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">Key Metrics</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-600">Average Duration</span>
              <span className="font-medium text-gray-800">
                {formatDuration(Math.round(currentStats.averageDuration))}
              </span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-600">Most Active Day</span>
              <span className="font-medium text-gray-800">
                {currentStats.mostActiveDay || 'N/A'}
              </span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-600">Favorite Activity</span>
              <span className="font-medium text-gray-800 capitalize">
                {currentStats.favoriteActivity}
              </span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-600">Average Distance</span>
              <span className="font-medium text-gray-800">
                {currentStats.totalActivities > 0 
                  ? `${(currentStats.totalDistance / currentStats.totalActivities).toFixed(1)} km`
                  : '0 km'
                }
              </span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-600">Average Calories</span>
              <span className="font-medium text-gray-800">
                {currentStats.totalActivities > 0 
                  ? Math.round(currentStats.totalCalories / currentStats.totalActivities).toLocaleString()
                  : '0'
                } per session
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Yearly overview for monthly view */}
      {viewType === 'monthly' && (
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">
            {selectedYear} Year Overview
          </h3>
          <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-12 gap-2">
            {Array.from({ length: 12 }, (_, i) => {
              const monthNum = i + 1;
              const monthStats = calculateMonthlyStats(activities, selectedYear, monthNum);
              const isCurrentMonth = monthNum === selectedMonth;
              
              return (
                <button
                  key={monthNum}
                  onClick={() => setSelectedMonth(monthNum)}
                  className={`p-3 rounded-lg border transition-colors ${
                    isCurrentMonth
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300 text-gray-600'
                  }`}
                >
                  <div className="text-xs font-medium">
                    {new Date(selectedYear, i, 1).toLocaleDateString('en-US', { month: 'short' })}
                  </div>
                  <div className="text-sm font-bold mt-1">
                    {monthStats.totalActivities}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};