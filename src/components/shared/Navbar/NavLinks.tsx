import { Link } from "react-router-dom";

const links = [
  { name: "Features", href: "#features" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "FAQ", href: "#faq" },
  { name: "Contact", href: "#contact" },
];

export default function NavLinks({ mobile = false }: { mobile?: boolean }) {
  return (
    <>
      {links.map((link) => (
        <Link
          key={link.name}
          to={link.href}
          className={`font-medium text-muted-foreground transition-colors hover:text-primary ${
            mobile ? "py-2 text-lg" : ""
          }`}
        >
          {link.name}
        </Link>
      ))}
    </>
  );
}
