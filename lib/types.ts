export interface ResponceNoteItem {
  id: string;
  title: string;
  content: string;
  categoryId: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}
export interface ResponceNotes {
  notes: ResponceNoteItem[];
  total: number;
}
