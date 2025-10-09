"use client";
import Image from "next/image";
import styles from "./page.module.css";
import { Wallet } from "@coinbase/onchainkit/wallet";
import SwapComponents from "./swap";
import TransactionComponents from "./transaction";
export default function Home() {
  return (
    <div className={styles.container}>
      <header className={styles.headerWrapper}>
        <Wallet />
      </header>

      <div className={styles.content}>
        <Image
          priority
          src="/sphere.svg"
          alt="Sphere"
          width={200}
          height={200}
        />
        <h1 className={styles.title}>OnchainKit</h1>

        <p>
          Get started by editing <code>app/page.tsx</code>
        </p>

        <div className={styles.componentsTitle}>
          <h2>TRANSACTION</h2>
          < TransactionComponents />
        </div>
        <div className={styles.componentsTitle}>
          <h2>SWAP</h2>
          < SwapComponents />
        </div>
        <div className={styles.componentsTitle}>
          <h2>SWAP</h2>

        </div>
        <div className={styles.componentsTitle}>
          <h2>SWAP</h2>

        </div>

      
      </div>
    </div>
  );
}
