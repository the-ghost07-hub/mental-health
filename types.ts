
export type Mood = 'Great' | 'Good' | 'Okay' | 'Down' | 'Rough';

export interface MoodLog {
  date: string;
  mood: Mood;
  note?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface ResourceItem {
  id: string;
  title: string;
  category: 'Article' | 'Hotline' | 'Practice';
  description: string;
  link: string;
}
