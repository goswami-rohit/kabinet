import Link from "next/link";
import { KabinetLogo } from "@/components/shared/kabinet-logo";

const COLUMNS = [
  { title: "Product", links: [["Home", "/"], ["How it works", "/#how-it-works"], ["Pricing", "/pricing"]] },
  { title: "Company", links: [["About", "/about"], ["Contact", "mailto:hello@brixta.site"]] },
  { title: "Account", links: [["Sign up", "/signup"], ["Log in", "/login"]] },
  { title: "Legal", links: [["Privacy policy", "/privacy"], ["Terms", "/terms"]] },
];

async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  return (
    <footer id="contact" className="border-t-4 border-border bg-card">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-12 text-sm sm:px-6 md:grid-cols-6">
        <div className="col-span-2">
          <KabinetLogo />
          <p className="mt-3 max-w-60 text-muted-foreground">A virtual data room that connects to ChatGPT.</p>
        </div>
        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="mb-3 font-block">{col.title}</h2>
            <ul className="space-y-2">
              {col.links.map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-muted-foreground hover:text-foreground">{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <p className="border-t border-border px-4 py-4 text-center text-xs text-muted-foreground">
        © <Year /> Kabinet by Brixta
      </p>
    </footer>
  );
}
