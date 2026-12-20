'use client';

import { useState } from 'react';
import { greet } from '../actions';

export default function GreetDemo() {
  const [message, setMessage] = useState('');

  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Вызов Server Function</h1>
      <button
        onClick={async () => setMessage(await greet('Студент'))}
        style={{ padding: '8px 16px', fontSize: '16px', cursor: 'pointer' }}
      >
        Поздороваться
      </button>
      <p style={{ marginTop: '1rem' }}>{message}</p>
    </main>
  );
}