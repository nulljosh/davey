import { useState } from 'react';
import Boxy from './Boxy.jsx';
import { t } from '../i18n.js';

// The first run: say what you want and it draws, or take the four-step tutorial, or just look around.
export default function Welcome({ onDescribe, onLesson, onClose }) {
  const [words, setWords] = useState('');
  const go = e => { e.preventDefault(); if (words.trim()) onDescribe(words.trim()); };
  return (
    <div className="tour-overlay" onClick={onClose}>
      <form className="tour-card" role="dialog" aria-modal="true" aria-label={t('describe_title')} onSubmit={go}
        onClick={e => e.stopPropagation()} onKeyDown={e => { if (e.key === 'Escape') onClose(); }}>
        <Boxy size={96} />
        <h2>{t('describe_title')}</h2>
        <textarea className="chat-input tour-words" rows={2} maxLength={2000} value={words} autoFocus aria-label={t('describe_title')}
          placeholder={t('describe_placeholder')} onChange={e => setWords(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) go(e); }} />
        <button type="submit" className="btn btn-primary" disabled={!words.trim()}>{t('send')}</button>
        <button type="button" className="btn tour-skip" onClick={onLesson}>{t('tour_lesson')}</button>
        <button type="button" className="account-link tour-look" onClick={onClose}>{t('tour_explore')}</button>
      </form>
    </div>
  );
}
