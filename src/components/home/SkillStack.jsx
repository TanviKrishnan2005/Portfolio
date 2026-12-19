import { skillGroups } from "../../data/skills"
import SectionHeading from "../ui/SectionHeading"
import SparkleSticker from "../ui/SparkleSticker"

/**
 * Homepage: categorised skills as outlined pills. On wide screens the
 * category sits in a left column, like a tidy spec sheet.
 */
export default function SkillStack() {
  return (
    <section aria-labelledby="skills-title" className="bg-paper px-5 pt-20 pb-6 sm:pt-24">
      <div className="mx-auto max-w-[50rem]">
        <SectionHeading id="skills-title" kicker="Skills">
          My skill stack
        </SectionHeading>

        <dl className="m-0 divide-y-2 divide-dashed divide-burgundy/15">
          {skillGroups.map((group, gi) => (
            <div
              key={group.title}
              className="reveal grid gap-3 py-5 first:pt-0 md:grid-cols-[14.5rem_1fr] md:gap-6"
              style={{ "--d": `${gi * 40}ms` }}
            >
              <dt className="flex items-center gap-2.5 self-start text-[1rem] font-bold whitespace-nowrap text-burgundy md:pt-1">
                <SparkleSticker className="size-4 shrink-0" color={gi % 2 === 0 ? "text-sky" : "text-butter"} />
                {group.title}
              </dt>
              <dd className="m-0">
                <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="cursor-default rounded-full border-2 border-burgundy bg-paper px-3 py-1 text-[0.87rem] font-semibold text-burgundy transition-[transform,background-color,box-shadow] duration-200 ease-out-soft hover:-translate-y-0.5 hover:bg-sky hover:shadow-[2px_2px_0_0_var(--color-burgundy)]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
