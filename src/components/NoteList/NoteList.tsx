import type { Note } from '../../types/note';
import NoteItem from '../NoteItem/NoteItem';
import css from './NoteList.module.css';

interface NoteListProps { notes: Note[]; onDelete: (id: string) => void; deletingId?: string; }
export default function NoteList({ notes, onDelete, deletingId }: NoteListProps) {
  if (notes.length === 0) return null;
  return <ul className={css.list}>{notes.map((note) => <NoteItem key={note.id} note={note} onDelete={onDelete} isDeleting={deletingId === note.id} />)}</ul>;
}
