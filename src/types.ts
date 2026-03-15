export interface User {
  id: string;
  name: string;
  email: string;
  role: 'member' | 'trainer' | 'admin';
  avatar?: string;
}

export interface HealthStats {
  bmi: number;
  bmr: number;
  tdee: number;
  heartRate: number;
  steps: number;
  sleepHours: number;
}

export interface WorkoutProgram {
  id: string;
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Moderate' | 'Advanced';
  duration: string;
  frequency: string;
  targetBmi: string;
  image: string;
}
