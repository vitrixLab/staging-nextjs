import Image from "next/image";

export default function Header() {
  return (
    <header className="topbar">
      <div className="wrap nav">
        <a className="brand brand-logo" href="#top" aria-label="Renegade Staging">
          <Image
            src="/images/logo.png"
            alt="Renegade Staging"
            className="renegade-logo"
            width={799}
            height={283}
            priority
            sizes="(max-width: 760px) 225px, 300px"
          />
        </a>
        <a className="navcta" href="#quote">
          REQUEST A FREE QUOTE
        </a>
      </div>
    </header>
  );
}
