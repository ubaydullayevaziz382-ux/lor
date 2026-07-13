"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import doctorsData from "@/lib/data/doctors.json";

const initialForm = {
  fullName: "",
  phone: "",
  email: "",
  doctor: "",
  department: "",
  date: "",
  time: "",
  notes: "",
};

function getTodayValue() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function readStoredAppointments() {
  if (typeof window === "undefined") return [];

  try {
    const stored = window.localStorage.getItem("clinic-appointments");
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export default function AppointmentPage() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    setAppointments(readStoredAppointments());

    const doctorSlug = searchParams.get("doctor");
    if (doctorSlug) {
      const matched = doctorsData.find((doctor) => doctor.slug === doctorSlug);
      if (matched) {
        setForm((current) => ({
          ...current,
          doctor: matched.name,
          department: matched.department,
          time: "",
        }));
      }
    }
  }, [searchParams]);

  const selectedDoctor = useMemo(
    () => doctorsData.find((doctor) => doctor.name === form.doctor) || null,
    [form.doctor],
  );

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = "Full name is required.";
    if (!/^\+?[0-9\s-]{7,15}$/.test(form.phone))
      nextErrors.phone = "Enter a valid phone number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      nextErrors.email = "Enter a valid email.";
    if (!form.doctor) nextErrors.doctor = "Choose a doctor.";
    if (!form.department) nextErrors.department = "Choose a department.";
    if (!form.date) nextErrors.date = "Select a date.";
    if (!form.time) nextErrors.time = "Select a time.";
    if (form.date && form.date < getTodayValue())
      nextErrors.date = "Past dates are not allowed.";
    if (
      selectedDoctor &&
      form.time &&
      !selectedDoctor.availableTimes.includes(form.time)
    ) {
      nextErrors.time = "That time is not available for this doctor.";
    }
    if (selectedDoctor && form.time && !selectedDoctor.availableTimes.length) {
      nextErrors.time = "This doctor has no available slots right now.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const updateField = (field, value) => {
    setForm((current) => {
      if (field === "doctor") {
        const matchedDoctor =
          doctorsData.find((doctor) => doctor.name === value) || null;
        return {
          ...current,
          doctor: value,
          department: matchedDoctor?.department || "",
          time:
            matchedDoctor &&
            current.time &&
            matchedDoctor.availableTimes.includes(current.time)
              ? current.time
              : "",
        };
      }

      return { ...current, [field]: value };
    });
    setErrors((current) => ({ ...current, [field]: undefined }));
    if (success) setSuccess("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    const booking = {
      id: Date.now(),
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      doctor: form.doctor,
      department: form.department,
      date: form.date,
      time: form.time,
      notes: form.notes.trim(),
      status: "Confirmed",
    };

    const updated = [booking, ...appointments];
    setAppointments(updated);
    try {
      window.localStorage.setItem(
        "clinic-appointments",
        JSON.stringify(updated),
      );
    } catch {
      // Ignore storage errors in restricted environments.
    }
    setSuccess(
      "Appointment booked successfully. It is now saved in your history.",
    );
    setErrors({});
    setForm(initialForm);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr]">
        <form
          onSubmit={handleSubmit}
          className="rounded-4xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/40"
        >
          <h1 className="text-3xl font-semibold">Book an appointment</h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Complete the form below to reserve your visit with one of our
            specialists.
          </p>
          {success ? (
            <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
              {success}
            </div>
          ) : null}
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-sm font-medium">Full Name</label>
              <input
                value={form.fullName}
                onChange={(e) => updateField("fullName", e.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
              />
              {errors.fullName ? (
                <p className="mt-1 text-sm text-rose-500">{errors.fullName}</p>
              ) : null}
            </div>
            <div>
              <label className="text-sm font-medium">Phone Number</label>
              <input
                value={form.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
              />
              {errors.phone ? (
                <p className="mt-1 text-sm text-rose-500">{errors.phone}</p>
              ) : null}
            </div>
            <div>
              <label className="text-sm font-medium">Email</label>
              <input
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
              />
              {errors.email ? (
                <p className="mt-1 text-sm text-rose-500">{errors.email}</p>
              ) : null}
            </div>
            <div>
              <label className="text-sm font-medium">Doctor</label>
              <select
                value={form.doctor}
                onChange={(e) => updateField("doctor", e.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
              >
                <option value="">Select a doctor</option>
                {doctorsData.map((doctor) => (
                  <option key={doctor.id} value={doctor.name}>
                    {doctor.name}
                  </option>
                ))}
              </select>
              {errors.doctor ? (
                <p className="mt-1 text-sm text-rose-500">{errors.doctor}</p>
              ) : null}
            </div>
            <div>
              <label className="text-sm font-medium">Department</label>
              <input
                value={form.department}
                readOnly
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-100 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
              />
              {errors.department ? (
                <p className="mt-1 text-sm text-rose-500">
                  {errors.department}
                </p>
              ) : null}
            </div>
            <div>
              <label className="text-sm font-medium">Date</label>
              <input
                type="date"
                min={getTodayValue()}
                value={form.date}
                onChange={(e) => updateField("date", e.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
              />
              {errors.date ? (
                <p className="mt-1 text-sm text-rose-500">{errors.date}</p>
              ) : null}
            </div>
            <div>
              <label className="text-sm font-medium">Time</label>
              <select
                value={form.time}
                onChange={(e) => updateField("time", e.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
              >
                <option value="">Select a time</option>
                {selectedDoctor
                  ? selectedDoctor.availableTimes.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))
                  : null}
              </select>
              {errors.time ? (
                <p className="mt-1 text-sm text-rose-500">{errors.time}</p>
              ) : null}
            </div>
            <div className="md:col-span-2">
              <label className="text-sm font-medium">Notes</label>
              <textarea
                value={form.notes}
                onChange={(e) => updateField("notes", e.target.value)}
                className="mt-2 min-h-28 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
          </div>
          <button
            type="submit"
            className="mt-6 rounded-full bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
          >
            Confirm Booking
          </button>
        </form>

        <div className="space-y-6">
          <div className="rounded-4xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/40">
            <h2 className="text-xl font-semibold">Appointment History</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Your recent bookings are saved locally in this browser.
            </p>
            {appointments.length === 0 ? (
              <p className="mt-4 text-sm text-slate-500">
                No appointments yet.
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {appointments.slice(0, 4).map((item) => (
                  <li
                    key={item.id}
                    className="rounded-2xl border border-slate-200 p-3 dark:border-slate-800"
                  >
                    <p className="font-semibold">{item.doctor}</p>
                    <p className="text-sm text-slate-500">
                      {item.date} • {item.time}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="rounded-4xl border border-slate-200 bg-linear-to-br from-sky-600 to-cyan-500 p-6 text-white shadow-xl shadow-sky-100 dark:shadow-sky-900/30">
            <h2 className="text-xl font-semibold">Need help booking?</h2>
            <p className="mt-2 text-sm text-sky-50">
              Call our team or visit the contact page for same-day support.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
