import Avatar from "../ui/Avatar";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { team } from "../../data/team";

export default function TeamSection() {
  return (
    <section id="team" className="py-16 lg:py-24">
      <div className="shell">
        <SectionHeading title="আমাদের টিম" text="ডাক পেলে এঁরাই ডোনার আর রোগীর পরিবারকে মিলিয়ে দেন।" />
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-6">
          {team.map((member, i) => (
            <li key={member.name}>
              <Reveal delay={(i % 3) * 0.07}>
                <div className="overflow-hidden rounded-2xl">
                  <Avatar
                    name={member.name}
                    photo={member.photo}
                    className="aspect-[4/5] w-full transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <h3 className="mt-3 text-xl">{member.name}</h3>
                <p className="text-muted">{member.role}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
