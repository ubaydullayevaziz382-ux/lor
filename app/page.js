"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import doctorsData from "@/lib/data/doctors.json";
import departmentsData from "@/lib/data/departments.json";
import servicesData from "@/lib/data/services.json";
import reviewsData from "@/lib/data/reviews.json";
import SectionHeading from "@/components/SectionHeading";

function Stat({ value, label }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white/80 p-6 text-center shadow-sm transition hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900/80">
      <p className="text-2xl font-semibold text-sky-600">{value}</p>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{label}</p>
    </div>
  );
}

function AnimatedCounter({ target, suffix = "" }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let frameId;
    const duration = 900;
    const startTime = Date.now();
    const step = () => {
      const progress = Math.min((Date.now() - startTime) / duration, 1);
      setValue(Math.floor(progress * target));
      if (progress < 1) frameId = requestAnimationFrame(step);
    };
    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [target]);

  return (
    <span>
      {value}
      {suffix}
    </span>
  );
}

export default function HomePage() {
  const [searchName, setSearchName] = useState("");
  const [searchSpecialty, setSearchSpecialty] = useState("");
  const [searchDepartment, setSearchDepartment] = useState("");
  const [searchDay, setSearchDay] = useState("");
  const [searchTime, setSearchTime] = useState("");
  const [openFaq, setOpenFaq] = useState(0);

  const featuredDoctors = doctorsData.slice(0, 6);

  const matchedDoctors = useMemo(() => {
    return doctorsData.filter((doctor) => {
      const byName = doctor.name
        .toLowerCase()
        .includes(searchName.toLowerCase());
      const bySpecialty = doctor.specialty
        .toLowerCase()
        .includes(searchSpecialty.toLowerCase());
      const byDepartment = doctor.department
        .toLowerCase()
        .includes(searchDepartment.toLowerCase());
      const byDay = !searchDay || doctor.workingDays.includes(searchDay);
      const byTime = !searchTime || doctor.availableTimes.includes(searchTime);
      return byName && bySpecialty && byDepartment && byDay && byTime;
    });
  }, [searchDay, searchDepartment, searchName, searchSpecialty, searchTime]);

  const faqItems = [
    {
      question: "Do you offer same-day visits?",
      answer:
        "Yes. We prioritize urgent consultations whenever possible and offer rapid booking support.",
    },
    {
      question: "Can I book a specialist online?",
      answer:
        "Absolutely. Select any doctor from the list and choose a time that fits your schedule.",
    },
    {
      question: "Do you accept insurance?",
      answer:
        "We work with most major insurers and can help confirm your coverage before your appointment.",
    },
  ];

  return (
    <div>
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-24">
        <div className="flex flex-col justify-center">
          <p className="mb-4 inline-flex w-fit rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700 dark:border-sky-900 dark:bg-sky-950/50 dark:text-sky-300">
            Trusted multidisciplinary care
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Modern healthcare that feels personal.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-400">
            Experience compassionate care, expert specialists, and seamless
            bookings at Northstar Clinic — all in one place.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/appointment"
              className="rounded-full bg-sky-600 px-6 py-3 font-semibold text-white shadow-lg shadow-sky-200 transition hover:bg-sky-700 dark:shadow-sky-900/40"
            >
              Book Appointment
            </Link>
            <Link
              href="/doctors"
              className="rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:border-sky-400 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              View Doctors
            </Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Stat
              value={<AnimatedCounter target={50} suffix="+" />}
              label="Doctors"
            />
            <Stat
              value={<AnimatedCounter target={20} suffix="+" />}
              label="Departments"
            />
            <Stat
              value={<AnimatedCounter target={15000} suffix="+" />}
              label="Happy Patients"
            />
            <Stat
              value={<AnimatedCounter target={24} suffix="/7" />}
              label="Support"
            />
          </div>
        </div>
        <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-100 shadow-2xl shadow-sky-100 dark:border-slate-800 dark:shadow-slate-950/40">
          <Image
            src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80"
            alt="Modern hospital interior"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/20 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 rounded-3xl border border-white/30 bg-white/20 p-6 text-white backdrop-blur-lg">
            <p className="text-sm uppercase tracking-[0.3em] text-sky-200">
              Leading-edge diagnostics
            </p>
            <p className="mt-2 text-xl font-semibold">
              Same-day appointments and premium support for your family’s
              wellness.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-lg shadow-slate-100 dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-slate-950/40">
          <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr_0.8fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">
                Advanced Search
              </p>
              <h3 className="mt-2 text-2xl font-semibold">
                Find the right doctor in seconds
              </h3>
            </div>
            <div>
              <label className="text-sm font-medium">Doctor Name</label>
              <input
                value={searchName}
                onChange={(event) => setSearchName(event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                placeholder="Search by name"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Specialty</label>
              <input
                value={searchSpecialty}
                onChange={(event) => setSearchSpecialty(event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                placeholder="Cardiologist"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Department</label>
              <input
                value={searchDepartment}
                onChange={(event) => setSearchDepartment(event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                placeholder="Cardiology"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Available Day</label>
              <select
                value={searchDay}
                onChange={(event) => setSearchDay(event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
              >
                <option value="">Any day</option>
                <option value="Mon">Mon</option>
                <option value="Tue">Tue</option>
                <option value="Wed">Wed</option>
                <option value="Thu">Thu</option>
                <option value="Fri">Fri</option>
                <option value="Sat">Sat</option>
                <option value="Sun">Sun</option>
              </select>
            </div>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-[1fr_1fr_1fr]">
            <div>
              <label className="text-sm font-medium">Available Time</label>
              <select
                value={searchTime}
                onChange={(event) => setSearchTime(event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
              >
                <option value="">Any time</option>
                <option value="08:00">08:00</option>
                <option value="08:30">08:30</option>
                <option value="09:00">09:00</option>
                <option value="09:30">09:30</option>
                <option value="10:00">10:00</option>
                <option value="10:30">10:30</option>
                <option value="11:00">11:00</option>
                <option value="11:30">11:30</option>
                <option value="12:00">12:00</option>
                <option value="13:00">13:00</option>
                <option value="14:00">14:00</option>
                <option value="15:00">15:00</option>
                <option value="16:00">16:00</option>
                <option value="17:00">17:00</option>
              </select>
            </div>
            <div className="md:col-span-2 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                Matching doctors
              </p>
              {matchedDoctors.length === 0 ? (
                <p className="mt-2 text-sm text-slate-500">
                  No doctors match that combination yet.
                </p>
              ) : (
                <div className="mt-3 grid gap-2 md:grid-cols-2">
                  {matchedDoctors.slice(0, 4).map((doctor) => (
                    <Link
                      key={doctor.id}
                      href={`/doctors/${doctor.slug}`}
                      className="rounded-2xl border border-slate-200 bg-white p-3 text-sm shadow-sm transition hover:border-sky-400 dark:border-slate-700 dark:bg-slate-900"
                    >
                      <p className="font-semibold">{doctor.name}</p>
                      <p className="text-slate-500">
                        {doctor.specialty} • {doctor.department}
                      </p>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Doctors"
          title="Meet our trusted specialists"
          description="Each clinician is handpicked for expertise, empathy, and a commitment to modern care."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredDoctors.map((doctor) => (
            <div
              key={doctor.id}
              className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-lg shadow-slate-100 transition hover:-translate-y-1 hover:shadow-2xl dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/40"
            >
              <div className="relative h-56">
                <Image
                  src={doctor.image}
                  alt={doctor.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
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
                <div className="mt-6 flex items-center justify-between">
                  <p className="text-sm text-slate-500">{doctor.experience}</p>
                  <Link
                    href={`/doctors/${doctor.slug}`}
                    className="text-sm font-semibold text-sky-600"
                  >
                    View profile →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Departments"
          title="Specialized care for every need"
          description="From diagnostics to emergency support, our departments work together to keep you well."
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
              <p className="mt-4 text-sm font-semibold text-sky-600">
                {department.doctors} Doctors
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Services"
          title="Care designed around your life"
          description="Fast, reliable treatment options with personalized support."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {servicesData.map((service) => (
            <div
              key={service.name}
              className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-sky-50 to-white p-6 shadow-lg shadow-slate-100 dark:border-slate-800 dark:from-slate-900 dark:to-slate-900 dark:shadow-slate-950/40"
            >
              <div className="text-4xl">{service.icon}</div>
              <h3 className="mt-4 text-xl font-semibold">{service.name}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions answered clearly"
          description="Helpful guidance for first-time patients and returning visitors."
        />
        <div className="mt-10 space-y-4">
          {faqItems.map((item, index) => (
            <div
              key={item.question}
              className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <button
                onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                className="flex w-full items-center justify-between text-left"
              >
                <span className="font-semibold">{item.question}</span>
                <span className="text-xl text-sky-600">
                  {openFaq === index ? "−" : "+"}
                </span>
              </button>
              {openFaq === index ? (
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
                  {item.answer}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="Patients trust our care"
          description="See what people say about their experience at Northstar Clinic."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {reviewsData.map((review) => (
            <div
              key={review.name}
              className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/40"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-100 font-semibold text-sky-700 dark:bg-sky-950/50 dark:text-sky-300">
                  {review.avatar}
                </div>
                <div>
                  <p className="font-semibold">{review.name}</p>
                  <p className="text-sm text-slate-500">{review.role}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400">
                “{review.comment}”
              </p>
              <p className="mt-4 text-sm font-semibold text-amber-500">
                {"★".repeat(review.rating)}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
