import { create } from 'zustand';
import { Route, TestCentre, UserProgress, Skill, Video, UserFlag, ShowMeTellMe } from '../types';

interface User {
  id: string;
  email: string;
  name: string;
  isSubscribed: boolean;
  subscriptionType?: 'monthly' | 'annual' | 'one-off';
}

interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  hasSeenOnboarding: boolean;
  testCentres: TestCentre[];
  routes: Route[];
  skills: Skill[];
  videos: Video[];
  showMeTellMe: ShowMeTellMe[];
  userProgress: UserProgress[];
  userFlags: UserFlag[];
  isLoading: boolean;
  
  setUser: (user: User | null) => void;
  setAuthenticated: (isAuthenticated: boolean) => void;
  setHasSeenOnboarding: (hasSeen: boolean) => void;
  setTestCentres: (centres: TestCentre[]) => void;
  setRoutes: (routes: Route[]) => void;
  setSkills: (skills: Skill[]) => void;
  setVideos: (videos: Video[]) => void;
  setShowMeTellMe: (questions: ShowMeTellMe[]) => void;
  setLoading: (isLoading: boolean) => void;
  updateUserProgress: (progress: UserProgress) => void;
  setUserFlags: (flags: UserFlag[]) => void;
  addOrUpdateUserFlag: (flag: UserFlag) => void;
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  isAuthenticated: false,
  hasSeenOnboarding: false,
  testCentres: [],
  routes: [],
  skills: [],
  videos: [],
  showMeTellMe: [],
  userProgress: [],
  userFlags: [],
  isLoading: false,

  setUser: (user) => set({ user, isAuthenticated: !!user }),
  setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
  setHasSeenOnboarding: (hasSeenOnboarding) => set({ hasSeenOnboarding }),
  setTestCentres: (testCentres) => set({ testCentres }),
  setRoutes: (routes) => set({ routes }),
  setSkills: (skills) => set({ skills }),
  setVideos: (videos) => set({ videos }),
  setShowMeTellMe: (showMeTellMe) => set({ showMeTellMe }),
  setLoading: (isLoading) => set({ isLoading }),
  setUserFlags: (userFlags) => set({ userFlags }),
  
  updateUserProgress: (progress) => set((state) => {
    const exists = state.userProgress.find(p => p.route_id === progress.route_id);
    if (exists) {
      return {
        userProgress: state.userProgress.map(p => p.route_id === progress.route_id ? progress : p)
      };
    }
    return { userProgress: [...state.userProgress, progress] };
  }),

  addOrUpdateUserFlag: (flag) => set((state) => {
    const exists = state.userFlags.find(f => f.id === flag.id);
    if (exists) {
      return {
        userFlags: state.userFlags.map(f => f.id === flag.id ? flag : f)
      };
    }
    return { userFlags: [...state.userFlags, flag] };
  }),
}));
