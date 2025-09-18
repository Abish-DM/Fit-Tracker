const STORAGE_KEY = 'sports-activities';

export const saveActivities = (activities) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(activities));
};

export const loadActivities = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const addActivity = (activity) => {
  const activities = loadActivities();
  activities.push(activity);
  saveActivities(activities);
  return activities;
};

export const updateActivity = (updatedActivity) => {
  const activities = loadActivities();
  const index = activities.findIndex(a => a.id === updatedActivity.id);
  if (index !== -1) {
    activities[index] = updatedActivity;
    saveActivities(activities);
  }
  return activities;
};

export const deleteActivity = (activityId) => {
  const activities = loadActivities();
  const filtered = activities.filter(a => a.id !== activityId);
  saveActivities(filtered);
  return filtered;
};