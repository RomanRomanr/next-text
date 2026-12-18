import Link from 'next/link';
import css from './Header.module.css';

const Header = () => {
  return (
    <header className={css.header}>
      <ul className={css.nav}>
        <li>
          <Link href='/' className={css.link}>
            Home
          </Link>
        </li>
        <li>
          <Link href='/notes' className={css.link}>
            Notes
          </Link>
        </li>
        <li>
          <Link href='/' className={css.link}>
            Other
          </Link>
        </li>
      </ul>
    </header>
  );
};

export default Header;
