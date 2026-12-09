import { Check, Minus, X } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeading } from "@/components/ui/layout";

type Mark = "yes" | "no" | "partly";

const rows: { feature: string; pick: [Mark, string]; others: [Mark, string] }[] = [
  {
    feature: "Main question it answers",
    pick: ["yes", "How often you reach — and why"],
    others: ["partly", "How long you were on screen"],
  },
  { feature: "Counts pickups", pick: ["yes", "Every urge you log"], others: ["yes", "Many count unlocks"] },
  { feature: "Records the trigger behind each pickup", pick: ["yes", "Boredom, stress, notifications…"], others: ["no", "Not captured"] },
  { feature: "On purpose vs. autopilot", pick: ["yes", "Your Intentionality score"], others: ["no", "Not captured"] },
  { feature: "Hour-by-hour urge pattern", pick: ["yes", "The Urge Map"], others: ["partly", "Some show pickups by hour"] },
  { feature: "Builds awareness in the moment", pick: ["yes", "Logging is the pause"], others: ["partly", "Mostly after the fact, in reports"] },
  { feature: "Works without an account", pick: ["yes", "No signup, ever"], others: ["partly", "Third-party apps often need one"] },
  { feature: "Data stays on your device", pick: ["yes", "Only in your browser"], others: ["partly", "Varies; often synced to the cloud"] },
];

const markIcon = {
  yes: { Icon: Check, label: "Yes", cls: "bg-lime text-[#0E0E10]" },
  no: { Icon: X, label: "No", cls: "bg-pink/40 text-ink" },
  partly: { Icon: Minus, label: "Partly", cls: "bg-ink/10 text-ink" },
};

function Cell({ mark, text, strong = false }: { mark: Mark; text: string; strong?: boolean }) {
  const { Icon, label, cls } = markIcon[mark];
  return (
    <td className="px-5 py-4 align-top sm:px-6">
      <span className="flex items-start gap-3">
        <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full ${cls}`}>
          <Icon aria-hidden className="h-3.5 w-3.5" strokeWidth={2.5} />
          <span className="sr-only">{label}:</span>
        </span>
        <span className={strong ? "font-medium text-ink" : "text-muted"}>{text}</span>
      </span>
    </td>
  );
}

export function Comparison() {
  return (
    <Section id="compare">
      <SectionHeading
        id="compare"
        eyebrow="PICK vs. screen time"
        title={
          <>
            Hours tell you how much. <span className="italic text-muted">Pickups tell you why.</span>
          </>
        }
        intro="Keep your screen-time report — it answers a real question. PICK answers the one it can't: what's pulling you back, when, and whether you meant it."
      />

      <Reveal className="mt-14 overflow-hidden rounded-2xl border border-line/10 bg-surface shadow-sm">
        <div className="overflow-x-auto" role="region" aria-labelledby="compare-title" tabIndex={0}>
          <table className="w-full min-w-[640px] border-collapse text-left text-small">
            <caption className="sr-only">Comparison of PICK with typical screen-time apps</caption>
            <thead>
              <tr className="border-b border-line/10 bg-sunken/60">
                <th scope="col" className="w-[30%] px-5 py-4 font-semibold text-muted sm:px-6">
                  &nbsp;
                </th>
                <th scope="col" className="px-5 py-4 text-body font-semibold text-ink sm:px-6">
                  PICK
                </th>
                <th scope="col" className="px-5 py-4 text-body font-semibold text-muted sm:px-6">
                  Typical screen-time apps
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.feature} className="border-b border-line/10 last:border-b-0">
                  <th scope="row" className="px-5 py-4 align-top font-medium text-ink sm:px-6">
                    {row.feature}
                  </th>
                  <Cell mark={row.pick[0]} text={row.pick[1]} strong />
                  <Cell mark={row.others[0]} text={row.others[1]} />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
      <p className="mt-5 text-small text-muted">
        Research on whether pickups or total screen time better predict problematic phone use is mixed — which is why
        we think you deserve both views. <Link
          href="/blog/phone-pickups-vs-screen-time"
          className="font-medium text-ink underline decoration-lime decoration-2 underline-offset-4"
        >
          Read the evidence
        </Link>
        .
      </p>
    </Section>
  );
}
