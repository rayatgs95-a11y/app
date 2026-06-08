export interface TestCentre {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
}

export interface RouteWaypoint {
  order: number;
  lat: number;
  lng: number;
  instruction: string;
  hazard_level: 'low' | 'medium' | 'high';
}

export interface Route {
  id: string;
  test_centre_id: string;
  name: string;
  distance: string;
  estimated_time: string;
  waypoints: RouteWaypoint[];
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  video_url: string;
  description: string;
}

export interface UserFlag {
  id: string;
  route_id: string;
  waypoint_index: number;
  note: string;
  category: string;
  created_at: string;
}

export interface UserProgress {
  user_id: string;
  route_id: string;
  completed: boolean;
  score: number;
  watched_videos: string[];
}
