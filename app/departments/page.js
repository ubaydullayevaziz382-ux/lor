import departmentsData from "@/lib/data/departments.json";
import SectionHeading from "@/components/SectionHeading";

export default function DepartmentsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Departments"
        title="Care across every specialty"
        description="Our multidisciplinary departments make it easy to coordinate advanced treatment and support."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {departmentsData.map((department) => (
          <div
            key={department.name}
            className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-100 transition hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/40"
          >
            <div className="text-4xl">{department.icon}</div>
            <h3 className="mt-4 text-xl font-semibold">{department.name}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
              {department.description}
            </p>
            <div className="mt-6 flex items-center justify-between">
              <span className="rounded-full bg-sky-50 px-3 py-1 text-sm font-semibold text-sky-700 dark:bg-sky-950/50">
                {department.doctors} Doctors
              </span>
              <span className="text-sm text-slate-500">24/7 Support</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
