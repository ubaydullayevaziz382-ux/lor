import servicesData from "@/lib/data/services.json";
import SectionHeading from "@/components/SectionHeading";

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Services"
        title="A full spectrum of medical services"
        description="From preventive screenings to urgent care, we offer well-rounded clinic support with a premium patient experience."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {servicesData.map((service) => (
          <div
            key={service.name}
            className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-100 transition hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/40"
          >
            <div className="text-4xl">{service.icon}</div>
            <h3 className="mt-4 text-xl font-semibold">{service.name}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
