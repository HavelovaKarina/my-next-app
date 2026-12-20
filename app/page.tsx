import Link from 'next/link';

export default function HomePage() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif', lineHeight: 1.8 }}>
      <h1>Практическая работа №1.3</h1>
      <ul>
        <li><Link href="/server-demo">Server Component</Link></li>
        <li><Link href="/client-demo">Client Component</Link></li>
        <li><Link href="/greet-demo">Server Function (greet)</Link></li>
        <li><Link href="/about">Статическая страница /about</Link></li>
        <li><Link href="/blog/nextjs-vvedenie">Динамическая /blog/nextjs-vvedenie</Link></li>
        <li><Link href="/blog/react-osnovy">Динамическая /blog/react-osnovy</Link></li>
        <li><Link href="/products/1">Товар 1 (Ноутбук)</Link></li>
        <li><Link href="/products/2">Товар 2 (Мышь)</Link></li>
      </ul>
    </main>
  );
}