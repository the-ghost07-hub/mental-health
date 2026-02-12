
import { Mood, ResourceItem } from './types';

export const MOOD_COLORS: Record<Mood, string> = {
  'Great': 'text-green-500',
  'Good': 'text-emerald-400',
  'Okay': 'text-blue-400',
  'Down': 'text-orange-400',
  'Rough': 'text-rose-500'
};

export const MOOD_EMOJIS: Record<Mood, string> = {
  'Great': '🤩',
  'Good': '😊',
  'Okay': '😐',
  'Down': '😔',
  'Rough': '😫'
};

export const RESOURCES: ResourceItem[] = [
  {
    id: '1',
    title: 'Managing Midterm Stress',
    category: 'Article',
    description: 'Learn effective time management and self-care strategies for exam season.',
    link: '#'
  },
  {
    id: '2',
    title: 'National Student Support Line',
    category: 'Hotline',
    description: '24/7 confidential support for students across the country.',
    link: 'tel:988'
  },
  {
    id: '3',
    title: '5-Minute Mindfulness',
    category: 'Practice',
    description: 'A quick grounding exercise for when you feel overwhelmed in class.',
    link: '#'
  },
  {
    id: '4',
    title: 'Overcoming Imposter Syndrome',
    category: 'Article',
    description: 'Why you deserve to be here and how to silence the inner critic.',
    link: '#'
  }
];
