import { useState } from 'react';
import css from './SearchBox.module.css';

interface SearchBoxProps { onSearch: (value: string) => void; }
export default function SearchBox({ onSearch }: SearchBoxProps) {
  const [value, setValue] = useState('');
  return <label className={css.wrapper}><span className={css.icon} aria-hidden="true">⌕</span><input className={css.input} type="search" value={value} placeholder="Пошук нотаток…" aria-label="Пошук нотаток" onChange={(event) => { setValue(event.target.value); onSearch(event.target.value); }} /></label>;
}
