export const calculateActivityStats = (activities) => {
  if (activities.length === 0) {
    return {
      totalActivities: 0,
      totalDuration: 0,
      totalDistance: 0,
      totalCalories: 0,
      averageDuration: 0,
      mostActiveDay: '',
      favoriteActivity: 'running',
    };
  }

  const totalActivities = activities.length;
  const totalDuration = activities.reduce((sum, a) => sum + a.duration, 0);
  const totalDistance = activities.reduce((sum, a) => sum + (a.distance || 0), 0);
  const totalCalories = activities.reduce((sum, a) => sum + (a.calories || 0), 0);
  const averageDuration = totalDuration / totalActivities;

  // Find most active day
  const dayCount = {};
  activities.forEach(a => {
    const dayOfWeek = new Date(a.date).toLocaleDateString('en-US', { weekday: 'long' });
    dayCount[dayOfWeek] = (dayCount[dayOfWeek] || 0) + 1;
  });
  const mostActiveDay = Object.entries(dayCount).reduce((a, b) => dayCount[a[0]] > dayCount[b[0]] ? a : b)[0] || '';

  // Find favorite activity
  const typeCount = {};
  activities.forEach(a => {
    typeCount[a.type] = (typeCount[a.type] || 0) + 1;
  });
  const favoriteActivity = Object.entries(typeCount).reduce((a, b) => typeCount[a[0]] > typeCount[b[0]] ? a : b)[0] || 'running';

  return {
    totalActivities,
    totalDuration,
    totalDistance,
    totalCalories,
    averageDuration,
    mostActiveDay,
    favoriteActivity,
  };
};

export const calculateMonthlyStats = (activities, year, month) => {
  const monthActivities = activities.filter(a => {
    const date = new Date(a.date);
    return date.getFullYear() === year && date.getMonth() === month - 1;
  });

  const baseStats = calculateActivityStats(monthActivities);
  
  const activitiesByType = {};
  const activitiesByDay = {};
  
  monthActivities.forEach(a => {
    activitiesByType[a.type] = (activitiesByType[a.type] || 0) + 1;
    const day = new Date(a.date).getDate().toString();
    activitiesByDay[day] = (activitiesByDay[day] || 0) + 1;
  });

  return {
    ...baseStats,
    month: new Date(year, month - 1).toLocaleDateString('en-US', { month: 'long' }),
    year,
    activitiesByType,
    activitiesByDay,
  };
};

export const calculateYearlyStats = (activities, year) => {
  const yearActivities = activities.filter(a => new Date(a.date).getFullYear() === year);
  const baseStats = calculateActivityStats(yearActivities);
  
  const monthlyBreakdown = [];
  for (let month = 1; month <= 12; month++) {
    monthlyBreakdown.push(calculateMonthlyStats(activities, year, month));
  }

  const activitiesByType = {};
  yearActivities.forEach(a => {
    activitiesByType[a.type] = (activitiesByType[a.type] || 0) + 1;
  });

  return {
    ...baseStats,
    year,
    monthlyBreakdown,
    activitiesByType,
  };
};