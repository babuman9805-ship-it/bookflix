export interface Book {
  id: string;
  title: string;
  subtitle?: string;
  author: string;
  coverStyle: 'midnight' | 'atomic' | 'ends' | 'silent' | 'alchemist' | 'think' | 'hobbit' | 'fourwinds' | 'richdad' | 'girl';
  scale?: number;
}

export interface ValueProp {
  id: string;
  title: string;
  description: string;
  icon: 'book' | 'device' | 'bookmark';
}
