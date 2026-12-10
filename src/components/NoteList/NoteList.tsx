import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { Note } from '../../types/note';
import { deleteNote } from '../../services/noteService';
import listCss from './NoteList.module.css';
import itemCss from '../NoteItem/NoteItem.module.css';

interface NoteListProps {
  notes: Note[];
}

const tagLabels: Record<Note['tag'], string> = {
  Todo: 'Завдання',
  Work: 'Робота',
  Personal: 'Особисте',
  Meeting: 'Зустріч',
  Shopping: 'Покупки',
};

export default function NoteList({ notes }: NoteListProps) {
  const queryClient = useQueryClient();
  const deleteMutation = useMutation({
    mutationFn: deleteNote,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  if (notes.length === 0) return null;

  return (
    <ul className={listCss.list}>
      {notes.map((note) => (
        <li className={itemCss.card} key={note.id}>
          <div className={itemCss.topLine}>
            <span className={`${itemCss.tag} ${itemCss[note.tag]}`}>{tagLabels[note.tag]}</span>
            <span className={itemCss.dot} aria-hidden="true">•••</span>
          </div>
          <h2 className={itemCss.title}>{note.title}</h2>
          <p className={itemCss.content}>{note.content}</p>
          <div className={itemCss.footer}>
            <span className={itemCss.date}>
              {new Date(note.createdAt).toLocaleDateString('uk-UA')}
            </span>
            <button
              className={itemCss.deleteButton}
              type="button"
              onClick={() => deleteMutation.mutate(note.id)}
              disabled={deleteMutation.isPending && deleteMutation.variables === note.id}
            >
              {deleteMutation.isPending && deleteMutation.variables === note.id ? 'Видалення…' : 'Видалити'}
            </button>
          </div>
          {deleteMutation.isError && deleteMutation.variables === note.id && (
            <p role="alert">Не вдалося видалити нотатку. Спробуйте ще раз.</p>
          )}
        </li>
      ))}
    </ul>
  );
}
