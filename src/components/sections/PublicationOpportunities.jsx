



import { BookOpen } from 'lucide-react';

export function PublicationOpportunities() {
  return (
    <section
      id="publications"
      aria-labelledby="publication-opportunities-heading"
      className="px-4 py-10 sm:px-6 sm:py-12 md:px-8 lg:px-10"
      style={{ background: '#FFFCF7' }}
    >
      <div className="mx-auto w-full max-w-5xl">

        {/* Heading */}
        <h2
          id="publication-opportunities-heading"
          className="text-center font-serif text-2xl font-bold
            tracking-tight text-[#1F3589]
            sm:text-3xl lg:text-4xl"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          Publication Opportunities
        </h2>

        <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#E5A82B]" />

        {/* Publication Card */}
        <div
          className="mt-7 flex flex-col gap-4 rounded-2xl
            border border-[#1F3589]/10 bg-white p-5
            shadow-[0_8px_30px_rgba(31,53,137,0.06)]
            sm:flex-row sm:items-start sm:gap-5 sm:p-7"
        >
          {/* Icon */}
          <div
            className="flex h-12 w-12 shrink-0 items-center
              justify-center rounded-xl bg-[#1F3589]
              text-[#E5A82B]"
          >
            <BookOpen size={24} aria-hidden="true" />
          </div>

          {/* Content */}
          <div className="min-w-0 flex-1">
            <p className="text-sm leading-7 text-slate-600 sm:text-base">
              Selected high-quality papers presented at the conference will
              be considered for publication in reputed peer-reviewed journals
              indexed in <strong className="font-semibold text-[#1F3589]">
                Scopus, ABDC, Web of Science (WoS)
              </strong>, and other recognized indexing databases, subject to
              the scope, editorial policies, and peer-review requirements of
              the respective journals. Authors may be required to pay an
              <strong className="font-semibold text-[#1F3589]">
                {' '}Article Processing Charge (APC)
              </strong>, wherever applicable, as per the journal's publication
              policy. In addition, the Conference Proceedings and Conference
              Compendium containing abstracts and/or extended abstracts of
              accepted papers will be published with an
              <strong className="font-semibold text-[#1F3589]">
                {' '}ISBN
              </strong> and made available to participants and stakeholders.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default PublicationOpportunities;

