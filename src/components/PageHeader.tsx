import type { CSSProperties, ReactNode } from "react";
import Container from "./ui/Container";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function PageHeader({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children?: ReactNode }) {
  return (
    <header className="tone-dark border-b hairline pb-14 pt-16 sm:pb-16 sm:pt-20">
      <Container>
        <p style={delay(0)} className="hero-in eyebrow accent">{eyebrow}</p>
        <h1 style={delay(100)} className="hero-in mt-4 max-w-3xl font-display text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl">{title}</h1>
        <p style={delay(200)} className="hero-in muted mt-5 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8">{description}</p>
        {children ? <div style={delay(300)} className="hero-in mt-6">{children}</div> : null}
      </Container>
    </header>
  );
}
