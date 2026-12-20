export interface Level {
  level_id: string;
  level_name: string;
  list_position: number;
  creator: string; // or User, add later
  first_victor: string; // or User
  completion_link: string; // YouTube Video ID to grab link and thumbnail
}
