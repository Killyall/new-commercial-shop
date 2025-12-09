import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header>
      <nav className="nav">
        <Link to="/about">О компании</Link>
        <Link to="/faq">FAQ</Link>
      </nav>
    </header>
  );
}
