import Link from "next/link"
import { Gamepad2Icon } from "lucide-react"

import { TEMPLATE_CREDIT } from "@/config/site"
import { RutwikLogo } from "@/components/rutwik-mark"
import { USER } from "@/features/portfolio/data/user"

import { FooterTree } from "./footer-tree/footer-tree"
import styles from "./footer-tree/footer-tree.module.css"

const BUILD_YEAR = new Date(
  process.env.BUILD_TIMESTAMP ?? Date.now()
).getFullYear()

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <FooterTree />
      <div className={`page-container ${styles.content}`}>
        <div className={styles.credits}>
          <Link href="/#top" aria-label="Back to the top">
            <RutwikLogo />
          </Link>
          <span>Built in Pune on cutting chai.</span>
          <p>
            © {BUILD_YEAR} {USER.displayName}
          </p>
        </div>
        <nav aria-label="Footer" className={styles.links}>
          <a href={TEMPLATE_CREDIT.url} target="_blank" rel="noopener">
            Template credit
          </a>
          <a href="/llms.txt" target="_blank">
            llms.txt
          </a>
          <Link href="/play">
            <Gamepad2Icon aria-hidden /> Play snake
          </Link>
        </nav>
      </div>
    </footer>
  )
}
