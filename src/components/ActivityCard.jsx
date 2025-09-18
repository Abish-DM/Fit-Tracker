import React from 'react';
import { Edit, Trash2, Clock, MapPin, Zap, Calendar } from 'lucide-react';

const getActivityIcon = (type) => {
  const icons = {
    running: '🏃',
    cycling: '🚴',
    swimming: '🏊',
    gym: '🏋️',
    yoga: '🧘',
    hiking: '🥾',
    football: '⚽',
    basketball: '🏀',
    tennis: '🎾',
    other: '🏃',
  };
  return icons[type] || '🏃';
};

const formatActivityType = (type) => {
  return type.charAt(0).toUpperCase() + type.slice(1);
};

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
};

const formatDuration = (minutes) => {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  
  if (hours === 0) {
    return `${remainingMinutes}m`;
  }
  
  return remainingMinutes === 0 ? `${hours}h` : `${hours}h ${remainingMinutes}m`;
};

export const ActivityCard = ({ activity, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200 p-6 border border-gray-100">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{getActivityIcon(activity.type)}</span>
          <div>
            <h3 className="font-semibold text-lg text-gray-800">
              {formatActivityType(activity.type)}
            </h3>
            <div className="flex items-center text-sm text-gray-500 mt-1">
              <Calendar size={14} className="mr-1" />
              {formatDate(activity.date)}
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(activity)}
            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Edit activity"
          >
            <Edit size={16} />
          </button>
          <button
            onClick={() => onDelete(activity.id)}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Delete activity"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="flex items-center text-sm text-gray-600">
          <Clock size={16} className="mr-2 text-blue-500" />
          <span className="font-medium">{formatDuration(activity.duration)}</span>
        </div>
        {activity.distance && (
          <div className="flex items-center text-sm text-gray-600">
            <MapPin size={16} className="mr-2 text-emerald-500" />
            <span className="font-medium">{activity.distance} km</span>
          </div>
        )}
        {activity.calories && (
          <div className="flex items-center text-sm text-gray-600">
            <Zap size={16} className="mr-2 text-orange-500" />
            <span className="font-medium">{activity.calories} cal</span>
          </div>
        )}
        {activity.distance && activity.duration && (
          <div className="flex items-center text-sm text-gray-600">
            <span className="mr-2">⚡</span>
            <span className="font-medium">
              {((activity.distance / activity.duration) * 60).toFixed(1)} km/h
            </span>
          </div>
        )}
      </div>

      {activity.notes && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-700">{activity.notes}</p>
        </div>
      )}
    </div>
  );
};