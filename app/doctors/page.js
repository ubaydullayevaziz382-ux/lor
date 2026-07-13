import Link from "next/link";
import Image from "next/image";
import doctorsData from "@/lib/data/doctors.json";
import SectionHeading from "@/components/SectionHeading";

export default function DoctorsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Doctors"
        title="Explore our expert care team"
        description="Browse specialists across every major department, all available for modern appointments."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {doctorsData.map((doctor) => (
          <div
            key={doctor.id}
            className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-lg shadow-slate-100 transition hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/40"
          >
            <div className="relative h-56">
              <Image
                src={doctor.image}
                alt={doctor.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-xl font-semibold">{doctor.name}</h3>
                  <p className="text-sm text-sky-600">{doctor.specialty}</p>
                </div>
                <span className="rounded-full bg-sky-50 px-3 py-1 text-sm font-semibold text-sky-700 dark:bg-sky-950/50">
                  ★ {doctor.rating}
                </span>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400">
                {doctor.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-500">
                <span className="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">
                  {doctor.department}
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">
                  {doctor.experience}
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">
                  {doctor.price}
                </span>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <p className="text-sm text-slate-500">
                  {doctor.workingDays.join(" • ")}
                </p>
                <Link
                  href={`/doctors/${doctor.slug}`}
                  className="rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-700"
                >
                  Book
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
