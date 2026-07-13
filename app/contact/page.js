import SectionHeading from "@/components/SectionHeading";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Contact"
        title="Reach our team"
        description="We are here to support your questions, booking needs, and care coordination."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/40">
          <h3 className="text-2xl font-semibold">Clinic information</h3>
          <ul className="mt-5 space-y-4 text-sm text-slate-600 dark:text-slate-400">
            <li>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                Address:
              </span>{" "}
              221 Harbor Avenue, Seattle, WA
            </li>
            <li>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                Phone:
              </span>{" "}
              +1 (800) 555-0142
            </li>
            <li>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                Email:
              </span>{" "}
              care@northstarclinic.com
            </li>
            <li>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                Hours:
              </span>{" "}
              Mon–Sun 08:00 – 20:00
            </li>
          </ul>
        </div>
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/40">
          <div className="h-72 rounded-[1.5rem] border border-dashed border-slate-300 bg-slate-100 p-6 dark:border-slate-700 dark:bg-slate-800">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">
              Map placeholder
            </p>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
              Embedded Google Map will appear here in a production build.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
