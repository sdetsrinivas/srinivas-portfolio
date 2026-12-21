import Link from "next/link";
export default function Nav({ contact = false }) {
  return (
    <header>
      <Link href="/" aria-label="Srinivas Viswanathan home">
        <svg width="80" height="46" viewBox="0 0 100 55" aria-hidden>
          <path d="M55 6H22C4 6 0 29 18 29H34Q39 29 36 35H6L1 46H33C53 46 58 20 39 20H22Q17 20 21 16H47L59 46H72L99 6H83L68 31Z" />
          <path fill="#fe480e" d="M4 50L61 47L58 52L3 55Z" />
        </svg>
      </Link>
      <nav>
        <Link aria-current={!contact ? "page" : undefined} href="/">
          Home
        </Link>
        <Link aria-current={contact ? "page" : undefined} href="/contact">
          Contact
        </Link>
      </nav>
    </header>
  );
}
