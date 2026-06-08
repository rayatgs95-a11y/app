import { create } from 'zustand';
import { Route, TestCentre, UserProgress } from '../types';

interface AppState {
  testCentres: TestCentre[];
  routes: Route[];
  userProgress: UserProgress[];
  isLoading: boolean;
  
  setTestCentres: (centres: TestCentre[]) => void;
  setRoutes: (routes: Route[]) => void;
  setLoading: (isLoading: boolean) => void;
  updateUserProgress: (progress: UserProgress) => void;
}

export const useAppStore = create<AppState>((set) => ({
  testCentres: [],
  routes: [],
  userProgress: [],
  isLoading: false,

  setTestCentres: (testCentres) => set({ testCentres }),
  setRoutes: (routes) => set({ routes }),
  setLoading: (isLoading) => set({ isLoading }),
  updateUserProgress: (progress) => set((state) => {
    const exists = state.userProgress.find(p => p.route_id === progress.route_id);
    if (exists) {
      return {
        userProgress: state.userProgress.map(p => p.route_id === progress.route_id ? progress : p)
      };
    }
    return { userProgress: [...state.userProgress, progress] };
  }),
}));
