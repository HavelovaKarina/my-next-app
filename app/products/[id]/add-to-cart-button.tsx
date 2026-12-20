'use client';

import { useState } from 'react';

export default function AddToCartButton() {
  const [added, setAdded] = useState(false);

  return (
    <button
      onClick={() => setAdded(true)}
      disabled={added}
      style={{
        padding: '8px 16px',
        fontSize: '16px',
        cursor: 'pointer',
        marginTop: '1rem',
      }}
    >
      {added ? 'Добавлено!' : 'В корзину'}
    </button>
  );
}