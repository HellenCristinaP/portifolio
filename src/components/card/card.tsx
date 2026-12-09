import type { Experience } from "@/utils/data/data";

export default function Card({ role, company, period, description, bullets, skills, duration } : Experience) {

  return (
    <section className="mx-auto mt-8 flex h-full w-full max-w-md flex-col rounded-md border border-[#e5deeb] border-l-2 border-l-[#d9c46c] bg-white p-6 text-left shadow-sm">
      <h2 className="mb-4 text-2xl font-bold text-[#1e0041]">{role}</h2>
      <h3 className="mb-2 text-xl font-semibold text-[#46355d]">{company}</h3>
      <p className="mb-4 text-[#62596c]">{period}</p>
      <p className="mb-4 text-[#62596c]">{duration}</p>
      <p className="max-w-lg text-[#3f3948]">{description}</p>
      {bullets && (
        <ul className="mt-4 list-inside list-disc text-[#46355d]">
          {bullets.map((bullet, index) => (
            <li key={index} className="mb-2">
              {bullet}
            </li>
          ))}
        </ul>
      )}
      {skills && (
        <div className="mt-4">
          <h3 className="text-lg font-semibold mb-2">Skills:</h3>
          <ul className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <li key={index} className="rounded-md bg-[#f4f1f8] px-3 py-1 text-sm text-[#46355d]">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}