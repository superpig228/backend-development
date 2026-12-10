import { useEffect, useRef, useState } from 'react';
import { askQuestion } from '../api/api.js';

export default function ChatInterface() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottom = useRef(null);
  useEffect(() => bottom.current?.scrollIntoView({ behavior: 'smooth' }), [messages, loading]);
  async function send(text = input) {
    const query = text.trim();
    if (!query || loading) return;
    setMessages((old) => [...old, { id: crypto.randomUUID(), role: 'user', text: query }]);
    setInput(''); setLoading(true);
    try {
      const answer = await askQuestion(query);
      setMessages((old) => [...old, { id: crypto.randomUUID(), role: 'assistant', text: answer }]);
    } catch {
      setMessages((old) => [...old, { id: crypto.randomUUID(), role: 'assistant', text: 'Не удалось получить ответ. Попробуйте ещё раз.' }]);
    } finally { setLoading(false); }
  }
  return <section className="chat-panel"><div className="chat-heading"><span className="assistant-avatar">✳</span><div><h2>Помощник по рецептам</h2><p>Подберёт блюдо по вашему запросу</p></div><span className="online-dot">в сети</span></div><div className="chat-messages">{messages.length === 0 && <div className="chat-welcome"><span>🍋</span><h3>Что приготовим сегодня?</h3><p>Напишите, какие продукты есть дома или что хочется съесть.</p><div className="suggestions">{['Что приготовить из курицы и риса?', 'Найди что-нибудь без мяса', 'Что можно приготовить быстро?'].map((q) => <button key={q} onClick={() => send(q)}>{q}</button>)}</div></div>}{messages.map((m) => <div key={m.id} className={`message ${m.role}`}><span>{m.role === 'user' ? 'Вы' : 'Помощник'}</span><p>{m.text}</p></div>)}{loading && <div className="message assistant"><span>Помощник</span><p className="typing">Подбираю рецепт…</p></div>}<div ref={bottom} /></div><form className="chat-form" onSubmit={(e) => { e.preventDefault(); send(); }}><input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Например: есть картофель и сыр…" aria-label="Ваш вопрос" /><button disabled={loading || !input.trim()} aria-label="Отправить">➤</button></form></section>;
}
