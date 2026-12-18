'use client'

import { getNotes } from '@/lib/api';
import css from './notes.module.css';
import { useEffect, useState } from 'react';
import { ResponceNoteItem} from '@/lib/types';

const Notes = () => {
  const [notes, setNotes] = useState<ResponceNoteItem[]>([]);
  const [click, setClick] = useState<boolean>(false)
  useEffect(() => {
    if (click === false) return
    const fetchNotes = async () =>{
      const res = await getNotes();
      setNotes(res.notes)
    }
    fetchNotes()
  }, [click])
  
  const clickToggle = () => {
    setClick(true)
    
  }
  const hideNotes = () => {
    setClick(false)
    setNotes([])
  }

  return (
    <div className={css.container}>
      <h1 className={css.heading}>My Notes</h1>
      <div className={css.actions}>
        <button
          className={css.getButton}
          onClick={clickToggle}
          disabled={click === true}
        >
          Get Notes
        </button>
        <button
          className={css.hideButton}
          onClick={hideNotes}
          disabled={click === false}
        >
          Hide Notes
        </button>
      </div>
      <ul className={css.list}>
        {notes.map(note => (
          <li key={note.id} className={css.item}>
            <h2 className={css.title}>{note.title}</h2>
            <p className={css.content}>{note.content}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Notes;
