"use client";
import { Url } from "next/dist/shared/lib/router/router";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Team", href: "/team" },
  { label: "Sponsors", href: "/sponsors" },
  { label: "Join", href: "/join" },
];

function NavListElement(props: {
  name: string;
  reference: Url;
  currentRef: string;
}) {
  return (
    <li
      className={
        props.reference == props.currentRef
          ? "text-hovered-txt bg-active-surface border-hovered-border hover:bg-active-surface hover:border-hovered-border rounded-full border-1 border-solid px-4 py-2 transition-all hover:text-white"
          : "text-muted hover:bg-smooth-surface hover:border-hovered-border rounded-full border-1 border-solid border-transparent px-4 py-2 transition-all hover:scale-105 hover:text-white"
      }
    >
      <Link href={props.reference}> {props.name}</Link>
    </li>
  );
}

export function Navbar() {
  const Pathname = usePathname();

  return (
    <nav>
      <ol className="m-2 flex flex-row justify-center gap-3 text-sm font-bold tracking-wider transition-all sm:m-5 sm:justify-around sm:gap-7 sm:tracking-wider">
        <NavListElement name="Home" reference="/" currentRef={Pathname} />
        <NavListElement name="About" reference="/about" currentRef={Pathname} />
        <NavListElement name="Team" reference="/team" currentRef={Pathname} />
        <NavListElement
          name="Sponsors"
          reference="/sponsors"
          currentRef={Pathname}
        />
        <NavListElement name="Join" reference="/join" currentRef={Pathname} />
      </ol>
    </nav>
  );
}
