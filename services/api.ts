import seedData from '../assets/seed-data.json';
import { TestCentre, Skill, ShowMeTellMe } from '../types';

// Mock API service
export const api = {
  fetchAppData: async () => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return {
      testCentres: seedData.test_centres as unknown as TestCentre[],
      skills: seedData.skills as unknown as Skill[],
      showMeTellMe: seedData.show_me_tell_me as unknown as ShowMeTellMe[],
      videos: []
    };
  }
};
