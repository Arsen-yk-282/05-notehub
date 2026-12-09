import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useDebouncedCallback } from 'use-debounce';
import { createNote, deleteNote, fetchNotes } from '../../services/noteService';
import type { CreateNotePayload } from '../../types/note';
import NoteList from '../NoteList/NoteList';
import Modal from '../Modal/Modal';
import NoteForm from '../NoteForm/NoteForm';
import Pagination from '../Pagination/Pagination';
import SearchBox from '../SearchBox/SearchBox';
import css from './App.module.css';

const PER_PAGE = 12;

export default function App() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const queryClient = useQueryClient();
  const queryKey = useMemo(() => ['notes', page, search], [page, search]);
  const notesQuery = useQuery({ queryKey, queryFn: () => fetchNotes({ page, perPage: PER_PAGE, search }) });

  const debouncedSearch = useDebouncedCallback((value: string) => {
    setPage(1);
    setSearch(value.trim());
  }, 400);

  const createMutation = useMutation({
    mutationFn: createNote,
    onSuccess: async () => { await queryClient.invalidateQueries({ queryKey: ['notes'] }); setIsModalOpen(false); },
  });
  const deleteMutation = useMutation({
    mutationFn: deleteNote,
    onSuccess: async () => { await queryClient.invalidateQueries({ queryKey: ['notes'] }); },
  });

  const handleCreate = (values: CreateNotePayload) => createMutation.mutateAsync(values).then(() => undefined);
  const notes = notesQuery.data?.notes ?? [];
  const totalPages = notesQuery.data?.totalPages ?? 0;

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <a className={css.logo} href="/" aria-label="NoteHub головна">Note<span>Hub</span></a>
        <div className={css.controls}>
          <SearchBox onSearch={debouncedSearch} />
          <button className={css.createButton} type="button" onClick={() => setIsModalOpen(true)}>Створити нотатку <span aria-hidden="true">＋</span></button>
        </div>
      </header>
      <main className={css.main}>
        <div className={css.headingRow}><div><p className={css.eyebrow}>ВАШ ПРОСТІР</p><h1>Мої нотатки</h1></div><span className={css.count}>{notesQuery.data ? `${notes.length} на сторінці` : 'Завантаження…'}</span></div>
        {notesQuery.isPending && <p className={css.status}>Завантажуємо нотатки…</p>}
        {notesQuery.isError && <div className={css.error}>Не вдалося завантажити нотатки. Перевірте токен у файлі .env та спробуйте ще раз.</div>}
        {!notesQuery.isPending && !notesQuery.isError && notes.length === 0 && <div className={css.empty}><span className={css.emptyIcon}>✎</span><h2>{search ? 'Нічого не знайдено' : 'Поки що немає нотаток'}</h2><p>{search ? 'Спробуйте змінити пошуковий запит.' : 'Створіть першу нотатку, щоб почати.'}</p></div>}
        {notes.length > 0 && <NoteList notes={notes} onDelete={(id) => deleteMutation.mutate(id)} deletingId={deleteMutation.isPending ? deleteMutation.variables : undefined} />}
        {totalPages > 1 && <Pagination pageCount={totalPages} currentPage={page} onPageChange={setPage} />}
      </main>
      {isModalOpen && <Modal onClose={() => setIsModalOpen(false)}><NoteForm onSubmit={handleCreate} onCancel={() => setIsModalOpen(false)} isSubmitting={createMutation.isPending} /></Modal>}
    </div>
  );
}
