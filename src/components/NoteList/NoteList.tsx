import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { Note } from '../../types/note';
import { deleteNote } from '../../services/noteService';
import css from './NoteList.module.css';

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
    <ul className={css.list}>
      {notes.map((note) => (
        <li className={css.card} key={note.id}>
          <div className={css.topLine}>
            <span className={`${css.tag} ${css[note.tag]}`}>{tagLabels[note.tag]}</span>
            <span className={css.dot} aria-hidden="true">•••</span>
          </div>
          <h2 className={css.title}>{note.title}</h2>
          <p className={css.content}>{note.content}</p>
          <div className={css.footer}>
            <span className={css.date}>{note.createdAt ? new Date(note.createdAt).toLocaleDateString('uk-UA') : 'Нотатка'}</span>
            <button
              className={css.deleteButton}
              type="button"
              onClick={() => deleteMutation.mutate(note.id)}
              disabled={deleteMutation.isPending && deleteMutation.variables === note.id}
            >
              {deleteMutation.isPending && deleteMutation.variables === note.id ? 'Видалення…' : 'Видалити'}
            </button>
          </div>
          {deleteMutation.isError && deleteMutation.variables === note.id && <p role="alert">Не вдалося видалити нотатку. Спробуйте ще раз.</p>}
        </li>
      ))}
    </ul>
  );
}
