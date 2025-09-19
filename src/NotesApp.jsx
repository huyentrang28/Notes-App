import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';

const STORAGE_KEY = 'notes_app_data_v1';

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (e) {
      console.error(e);
      return initialValue;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

export default function NotesApp() {
  const [notes, setNotes] = useLocalStorage(STORAGE_KEY, []);
  const [activeId, setActiveId] = useState(null);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/service-worker.js')
        .then(reg => console.log('SW registered', reg))
        .catch(err => console.warn('SW failed', err));
    }
  }, []);

  // Chỉ khởi tạo ghi chú mẫu khi lần đầu vào app (notes rỗng và activeId null)
  useEffect(() => {
    if (notes.length === 0 && activeId === null) {
      const firstNote = {
        id: Date.now(),
        content: '# Xin chào!\nĐây là ghi chú mẫu. Nhấn vào đây để chỉnh sửa hoặc tạo ghi chú mới.',
        date: new Date().toISOString()
      };
      setNotes([firstNote]);
      setActiveId(firstNote.id);
      setDraft(firstNote.content);
    }
  }, [notes, activeId]);

  function createNote() {
    const newNote = {
      id: Date.now(),
      content: '# Tiêu đề mới\nGhi chú tại đây...',
      date: new Date().toISOString()
    };
    setNotes([newNote, ...notes]);
    setActiveId(newNote.id);
    setDraft(newNote.content);
  }

  function saveNote() {
    setNotes(notes.map(n => n.id === activeId ? {...n, content: draft, date: new Date().toISOString()} : n));
  }

  function deleteNote(id) {
    if (!confirm('Bạn có chắc muốn xoá ghi chú này?')) return;
    setNotes(notes.filter(n => n.id !== id));
    if (id === activeId) {
      setActiveId(null);
      setDraft('');
    }
  }

  const activeNote = notes.find(n => n.id === activeId);

  return (
    <div style={styles.container}>
      <aside style={styles.sidebar} className="sidebar">
        <button style={styles.button} onClick={createNote}>+ Ghi chú mới</button>
        <ul style={styles.list}>
          {notes.map(note => (
            <li key={note.id} style={note.id === activeId ? styles.activeItem : styles.item}
                onClick={() => { setActiveId(note.id); setDraft(note.content); }}>
              <div style={{fontWeight:'bold', fontSize:14}}>{note.content.split('\n')[0]}</div>
              <div style={{fontSize:12, color:'#666'}}>{new Date(note.date).toLocaleString()}</div>
              <button style={styles.deleteBtn} onClick={(e) => {e.stopPropagation(); deleteNote(note.id)}}>X</button>
            </li>
          ))}
        </ul>
      </aside>

      <main style={styles.editor} className="editor">
        {activeNote ? (
          <>
            <textarea value={draft} onChange={e => setDraft(e.target.value)} style={styles.textarea}></textarea>
            <button style={styles.button} onClick={saveNote}>💾 Lưu</button>
            <h3>Xem trước (Markdown):</h3>
            <div style={styles.preview}><ReactMarkdown>{draft}</ReactMarkdown></div>
          </>
        ) : (
          <p>Chọn một ghi chú hoặc tạo mới để bắt đầu.</p>
        )}
      </main>
    </div>
  );
}

const styles = {
  container: { display:'flex', height:'100vh', fontFamily:'Inter, sans-serif' },
  sidebar: { width:'280px', borderRight:'1px solid #ddd', padding:12, overflowY:'auto' },
  list: { listStyle:'none', padding:0, marginTop:12 },
  item: { padding:8, marginBottom:4, borderRadius:6, background:'#f9f9f9', cursor:'pointer', position:'relative' },
  activeItem: { padding:8, marginBottom:4, borderRadius:6, background:'#e0f2fe', cursor:'pointer', position:'relative' },
  deleteBtn: { position:'absolute', top:8, right:8, background:'#ef4444', color:'#fff', border:'none', borderRadius:4, cursor:'pointer', fontSize:10, padding:'2px 6px' },
  editor: { flex:1, padding:12, display:'flex', flexDirection:'column' },
  textarea: { flex:1, padding:12, border:'1px solid #ddd', borderRadius:6, fontFamily:'monospace', fontSize:14, marginBottom:8 },
  preview: { flex:1, padding:12, border:'1px solid #eee', borderRadius:6, background:'#fafafa', overflowY:'auto' },
  button: { padding:'6px 12px', borderRadius:6, border:'none', background:'#2563eb', color:'#fff', cursor:'pointer', marginBottom:8 }
};
