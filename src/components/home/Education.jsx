import { education } from "../../data/education"
import SectionHeading from "../ui/SectionHeading"

/** Homepage: minimal education row with a burgundy monogram (no official logo used). */
export default function Education() {
  return (
    <section aria-labelledby="education-title" className="bg-paper px-5 pt-16 pb-20 sm:pt-20 sm:pb-24">
      <div className="mx-auto max-w-[50rem]">
        <SectionHeading id="education-title" kicker="Education" sparkle="text-butter">
          Where I study
        </SectionHeading>
        <ul className="m-0 list-none p-0">
          {education.map((e) => (
            <li
              key={e.school}
              className="reveal sticker flex flex-col gap-4 rounded-3xl bg-butter p-5 sm:flex-row sm:items-center sm:gap-5 sm:p-6"
            >
              <span
                aria-hidden="true"
                className="font-soft grid size-14 shrink-0 place-items-center rounded-full border-2 border-burgundy bg-burgundy text-xl font-semibold text-butter shadow-[3px_3px_0_0_var(--color-sky)]"
              >
                {e.monogram}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-soft m-0 text-[1.45rem] leading-tight font-semibold text-burgundy">{e.school}</h3>
                <p className="mt-1 mb-0 font-medium text-ink">{e.degree}</p>
                <p className="mt-1 mb-0 text-[0.95rem] text-muted">
                  CGPA: <span className="font-semibold text-burgundy">{e.cgpa}</span>
                </p>
              </div>
              <div className="text-[0.95rem] sm:text-right">
                <p className="m-0 inline-block rounded-full border-2 border-burgundy bg-sky px-3 py-0.5 font-bold text-burgundy">
                  {e.years}
                </p>
                <p className="mt-1.5 mb-0 text-muted">{e.location}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
