import { agency } from "@/data/content";

export default function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-5 py-8 text-sm text-muted">
        <p>© {new Date().getFullYear()} {agency.name}</p>
        <a href="mailto:hello@blueprintco.example" className="hover:text-fg">hello@blueprintco.example</a>
      </div>
    </footer>
  );
}
