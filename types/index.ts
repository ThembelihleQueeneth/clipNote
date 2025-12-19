export type User = {
  id: string;
  email: string;
  username: string;
  password: string; // In real app, this should be hashed
};

export type Note = {
  id: string;
  title: string;
  content: string;
  category: 'work' | 'study' | 'personal';
  userId: string;
  createdAt: string;
  updatedAt: string;
  isEdited: boolean;
};

export type Category = {
  id: string;
  name: 'work' | 'study' | 'personal';
  icon: string;
  color: string;
};