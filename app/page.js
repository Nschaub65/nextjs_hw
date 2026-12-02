import Link from 'next/link';

export default function Home() {
  return (
    <main>
      <h1>NextJS Homework</h1>
      <ul>
        <li><Link href="/counter">Counters</Link></li>
        <li><Link href="/githublink">GitHub link</Link></li>
        <li><Link href="/store">Store</Link></li>
      </ul>
    </main>
  );
}
