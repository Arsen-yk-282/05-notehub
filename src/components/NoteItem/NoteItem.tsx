import type { Note } from '../../types/note';
import css from './NoteItem.module.css';

interface NoteItemProps { note: Note; onDelete: (id: string) => void; isDeleting?: boolean; }
const tagLabels: Record<Note['tag'], string> = { Todo: 'Завдання', Work: 'Робота', Personal: 'Особисте', Meeting: 'Зустріч', Shopping: 'Покупки' };
export default function NoteItem({ note, onDelete, isDeleting = false }: NoteItemProps) {
  return <li className={css.card}><div className={css.topLine}><span className={`${css.tag} ${css[note.tag]}`}>{tagLabels[note.tag] ?? note.tag}</span><span className={css.dot} aria-hidden="true">•••</span></div><h2 className={css.title}>{note.title}</h2><p className={css.content}>{note.content}</p><div className={css.footer}><span className={css.date}>{note.createdAt ? new Date(note.createdAt).toLocaleDateString('uk-UA') : 'Нотатка'}</span><button className={css.deleteButton} type="button" onClick={() => onDelete(note.id)} disabled={isDeleting}>{isDeleting ? 'Видалення…' : 'Видалити'}</button></div></li>;
}
