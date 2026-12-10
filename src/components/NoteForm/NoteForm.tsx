import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createNote } from '../../services/noteService';
import type { CreateNotePayload, NoteTag } from '../../types/note';
import css from './NoteForm.module.css';

interface NoteFormProps {
  onCancel: () => void;
}

const schema = Yup.object({
  title: Yup.string()
    .trim()
    .min(3, 'Мінімум 3 символи')
    .max(50, 'Максимум 50 символів')
    .required('Введіть заголовок'),
  content: Yup.string().max(500, 'Максимум 500 символів'),
  tag: Yup.mixed<NoteTag>()
    .oneOf(['Todo', 'Work', 'Personal', 'Meeting', 'Shopping'])
    .required('Оберіть тег'),
});

export default function NoteForm({ onCancel }: NoteFormProps) {
  const queryClient = useQueryClient();
  const createMutation = useMutation({
    mutationFn: createNote,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['notes'] });
      onCancel();
    },
  });

  const handleSubmit = async (values: CreateNotePayload) => {
    await createMutation.mutateAsync(values);
  };

  return (
    <div className={css.wrapper}>
      <div className={css.header}>
        <div>
          <p className={css.eyebrow}>НОВА НОТАТКА</p>
          <h2>Створити нотатку</h2>
        </div>
        <button className={css.close} type="button" onClick={onCancel} aria-label="Закрити">×</button>
      </div>

      <Formik
        initialValues={{ title: '', content: '', tag: 'Todo' as NoteTag }}
        validationSchema={schema}
        onSubmit={handleSubmit}
      >
        {({ isValid, dirty }) => (
          <Form className={css.form}>
            <div className={css.formGroup}>
              <label htmlFor="title">Заголовок</label>
              <Field
                id="title"
                name="title"
                type="text"
                placeholder="Наприклад, плани на тиждень"
                className={css.input}
                maxLength={50}
              />
              <ErrorMessage name="title" component="span" className={css.error} />
            </div>

            <div className={css.formGroup}>
              <label htmlFor="content">Зміст</label>
              <Field
                as="textarea"
                id="content"
                name="content"
                rows={6}
                placeholder="Запишіть важливі думки…"
                className={css.textarea}
                maxLength={500}
              />
              <ErrorMessage name="content" component="span" className={css.error} />
            </div>

            <div className={css.formGroup}>
              <label htmlFor="tag">Категорія</label>
              <Field as="select" id="tag" name="tag" className={css.select}>
                <option value="Todo">Завдання</option>
                <option value="Work">Робота</option>
                <option value="Personal">Особисте</option>
                <option value="Meeting">Зустріч</option>
                <option value="Shopping">Покупки</option>
              </Field>
              <ErrorMessage name="tag" component="span" className={css.error} />
            </div>

            {createMutation.isError && (
              <p className={css.error} role="alert">
                Не вдалося створити нотатку. Спробуйте ще раз.
              </p>
            )}

            <div className={css.actions}>
              <button type="button" className={css.cancelButton} onClick={onCancel}>Скасувати</button>
              <button
                type="submit"
                className={css.submitButton}
                disabled={!dirty || !isValid || createMutation.isPending}
              >
                {createMutation.isPending ? 'Створення…' : 'Створити нотатку'}
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
}
