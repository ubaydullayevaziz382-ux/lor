import SectionHeading from "@/components/SectionHeading";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="About"
        title="Care that combines expertise and compassion"
        description="Northstar Clinic is built around a simple promise: every patient deserves clear guidance, modern treatment, and a calming experience."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-lg shadow-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/40">
          <h3 className="text-2xl font-semibold">Why patients choose us</h3>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
            <li>• Modern facilities and advanced diagnostic technology</li>
            <li>• Coordinated care across specialties and departments</li>
            <li>• Easy digital appointment booking and follow-up support</li>
          </ul>
        </div>
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-lg shadow-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/40">
          <h3 className="text-2xl font-semibold">Our values</h3>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
            <li>• Trust, transparency, and respect in every visit</li>
            <li>• Personalized treatment experiences for every patient</li>
            <li>• Wellness, prevention, and recovery as one journey</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
