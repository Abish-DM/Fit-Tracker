// Activity types as constants for validation and reference
export const ACTIVITY_TYPES = [
  'running',
  'cycling',
  'swimming',
  'gym',
  'yoga',
  'hiking',
  'football',
  'basketball',
  'tennis',
  'other'
];

// Activity factory function
export const createActivity = ({
  id,
  date,
  type,
  duration,
  distance,
  calories,
  notes
}) => ({
  id: id || Date.now().toString(),
  date,
  type,
  duration, // in minutes
  distance, // in kilometers (optional)
  calories, // optional
  notes, // optional
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
});

// Stats factory function
export const createActivityStats = () => ({
  totalActivities: 0,
  totalDuration: 0,
  totalDistance: 0,
  totalCalories: 0,
  averageDuration: 0,
  mostActiveDay: '',
  favoriteActivity: 'running'
});

// Monthly stats factory function
export const createMonthlyStats = (month, year) => ({
  ...createActivityStats(),
  month,
  year,
  activitiesByType: {},
  activitiesByDay: {}
});

// Yearly stats factory function
export const createYearlyStats = (year) => ({
  ...createActivityStats(),
  year,
  monthlyBreakdown: [],
  activitiesByType: {}
});

// Validation functions
export const isValidActivityType = (type) => {
  return ACTIVITY_TYPES.includes(type);
};

export const validateActivity = (activity) => {
  const errors = [];
  
  if (!activity.date) errors.push('Date is required');
  if (!activity.type || !isValidActivityType(activity.type)) errors.push('Valid activity type is required');
  if (!activity.duration || activity.duration <= 0) errors.push('Duration must be a positive number');
  if (activity.distance !== undefined && activity.distance < 0) errors.push('Distance must be non-negative');
  if (activity.calories !== undefined && activity.calories < 0) errors.push('Calories must be non-negative');
  
  return {
    isValid: errors.length === 0,
    errors
  };
};