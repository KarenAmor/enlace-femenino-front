import Image from 'next/image';
import styles from '@/app/page.module.css';
import Link from 'next/link';
import {TextComponent} from '@/shared/components/TextComponent';

export default async function Home() {
  return (
    <main className={styles.main} aria-label="home-page">
      <div className={styles.description}>
        <p>
          Get started by editing{" "}
          <code className={styles.code}>app/page.tsx</code>
        </p>
        <div>
          <a
            href="https://vercel.com?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            By{' '}
            <Image
              src="/vercel.svg"
              alt="Vercel Logo"
              className={styles.vercelLogo}
              width={100}
              height={24}
              priority
            />
          </a>
        </div>
      </div>

      <div className={styles.center}>
        <Image
          className={styles.logo}
          src="/next.svg"
          alt="Next.js Logo"
          width={180}
          height={37}
          priority
        />
      </div>
      <TextComponent type="h1">
        Welcome to Enlace Femenino Boilerplate
      </TextComponent>
      <br />

      <div className={styles.grid}>
        <a
          href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          className={styles.card}
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2>
            Docs <span>-&gt;</span>
          </h2>
          <p>Find in-depth information about Next.js features and API.</p>
        </a>

        <a
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          className={styles.card}
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2>
            Learn <span>-&gt;</span>
          </h2>
          <p>Learn about Next.js in an interactive course with&nbsp;quizzes!</p>
        </a>
        <Link href="/users" className={styles.card} passHref>
          <h2>
            Ir Users <span>-&gt;</span>
          </h2>
          <p>Check how to implement a user list in app directory</p>
        </Link>
        <Link href="/tester" className={styles.card} passHref>
          <h2>
            Ir Components <span>-&gt;</span>
          </h2>
          <p>Check how to implement all components app</p>
        </Link>
      </div>
    </main>
  );
}
