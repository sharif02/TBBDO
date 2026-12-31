import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { works } from "../../data/works";
import { asset } from "../../utils/asset";
import { toBn } from "../../utils/format";

export default function WorkSection() {
  const [main, ...others] = works;
  return (
    <section id="work" className="py-16 lg:py-24">
      <div className="shell">
        <SectionHeading title="আমরা যেসব কাজ করি" />
        <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-14">
          <Reveal className="overflow-hidden rounded-3xl bg-blood text-white">
            {main.image && <img src={asset(main.image)} alt="" loading="lazy" className="aspect-[16/8] w-full object-cover" />}
            <div className="p-7 sm:p-10">
              <main.icon className="text-5xl text-marigold" aria-hidden="true" />
              <h3 className="mt-5 text-3xl">{main.title}</h3>
              <p className="mt-2 text-lg">{main.text}</p>
              <ol className="mt-7 space-y-4">
                {main.steps.map((step, i) => (
                  <li key={step} className="flex items-center gap-4 border-t border-white/30 pt-4 text-lg font-medium">
                    <span className="font-display text-4xl leading-none font-bold text-marigold">{toBn(i + 1)}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <ul className="flex flex-col justify-between divide-y divide-line">
            {others.map((work, i) => (
              <li key={work.title} className="grow py-7 first:pt-0 last:pb-0">
                <Reveal delay={i * 0.08} className="flex gap-5">
                  {work.image ? (
                    <img src={asset(work.image)} alt="" loading="lazy" className="size-24 shrink-0 rounded-2xl object-cover" />
                  ) : (
                    <span className="grid size-18 shrink-0 place-items-center rounded-2xl bg-blush text-3xl text-blood sm:size-24 sm:text-4xl">
                      <work.icon aria-hidden="true" />
                    </span>
                  )}
                  <div>
                    <h3 className="text-2xl">{work.title}</h3>
                    <p className="mt-1.5 text-muted">{work.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
