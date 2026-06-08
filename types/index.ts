export interface TestCentre {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  region: string;
  contact_info?: string;
  routes?: Route[];
}

export interface Route {
  id: string;
  test_centre_id: string;
  variant: string;
  name: string;
  description: string;
  duration_mins: number;
  difficulty_level?: 'easy' | 'moderate' | 'hard';
  waypoints?: Waypoint[];
}

export interface Waypoint {
  id: string;
  route_id: string;
  sequence_order: number;
  latitude: number;
  longitude: number;
  instruction: string;
  skill_ids?: string[];
}

export interface Skill {
  id: string;
  name: string;
  category: 'manoeuvre' | 'general_skill' | 'safety_check';
  description: string;
  video_id: string;
}

export interface Video {
  id: string;
  title: string;
  url: string;
  thumbnail_url: string;
  duration_secs: number;
}

export interface ShowMeTellMe {
  id: string;
  type: 'show_me' | 'tell_me';
  question: string;
  answer: string;
  video_id?: string;
}

export interface UserProgress {
  id: string;
  user_id: string;
  route_id: string;
  status: 'not_started' | 'in_progress' | 'completed';
  last_accessed_at: string;
  completion_date?: string;
}

export interface UserFlag {
  id: string;
  user_id: string;
  route_id?: string;
  latitude: number;
  longitude: number;
  flag_type: 'tricky_spot' | 'revision_needed' | 'good_to_go';
  note: string;
  created_at: string;
}
