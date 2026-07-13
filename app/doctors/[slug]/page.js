import Image from "next/image";
import Link from "next/link";
import doctorsData from "@/lib/data/doctors.json";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return doctorsData.map((doctor) => ({ slug: doctor.slug }));
}

export function generateMetadata({ params }) {
  const doctor = doctorsData.find((item) => item.slug === params.slug);
  if (!doctor) return {};
  return {
    title: `${doctor.name} | Northstar Clinic`,
    description: doctor.description,
  };
}

export default function DoctorDetailsPage({ params }) {
  const doctor = doctorsData.find((item) => item.slug === params.slug);
  if (!doctor) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl shadow-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/40">
          <div className="relative h-[430px]">
            <Image
              src={doctor.image}
              alt={doctor.name}
              fill
              className="object-cover"
            />
          </div>
          <div className="p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">
              {doctor.department}
            </p>
            <h1 className="mt-2 text-3xl font-semibold">{doctor.name}</h1>
            <p className="mt-2 text-lg text-sky-600">{doctor.specialty}</p>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400">
              {doctor.biography}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {doctor.languages.map((language) => (
                <span
                  key={language}
                  className="rounded-full bg-slate-100 px-3 py-1 text-sm dark:bg-slate-800"
                >
                  {language}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/40">
            <h2 className="text-2xl font-semibold">Biography</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400">
              {doctor.biography}
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">
                  Experience
                </p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  {doctor.experience}
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">
                  Consultation Fee
                </p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  {doctor.price}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/40">
            <h2 className="text-2xl font-semibold">Education & Certificates</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-400">
              {doctor.education.map((entry) => (
                <li
                  key={entry}
                  className="rounded-2xl bg-slate-50 px-3 py-2 dark:bg-slate-800"
                >
                  {entry}
                </li>
              ))}
              {doctor.certificates.map((entry) => (
                <li
                  key={entry}
                  className="rounded-2xl bg-slate-50 px-3 py-2 dark:bg-slate-800"
                >
                  {entry}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/40">
            <h2 className="text-2xl font-semibold">Services & Schedule</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">
                  Services
                </p>
                <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  {doctor.services.map((service) => (
                    <li key={service}>{service}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">
                  Schedule
                </p>
                <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  {doctor.schedule.map((slot) => (
                    <li key={slot}>{slot}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/40">
            <h2 className="text-2xl font-semibold">Patient Reviews</h2>
            <div className="mt-4 space-y-3">
              {doctor.reviews.map((review) => (
                <div
                  key={review.name}
                  className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">{review.name}</p>
                    <p className="text-sm font-semibold text-amber-500">
                      {"★".repeat(review.rating)}
                    </p>
                  </div>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                    {review.comment}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/40">
            <h2 className="text-2xl font-semibold">Book a Visit</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Choose a convenient day and time for your consultation.
            </p>
            <Link
              href={`/appointment?doctor=${doctor.slug}`}
              className="mt-5 inline-flex rounded-full bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
            >
              Reserve Appointment
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
