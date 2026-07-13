"use client";

import { useEffect, useMemo, useState } from "react";
import doctorsData from "@/lib/data/doctors.json";

const ADMIN_PASSWORD = "admin123";

export default function AdminPage() {
  const [authorized, setAuthorized] = useState(false);
  const [password, setPassword] = useState("");
  const [appointments, setAppointments] = useState([]);
  const [search, setSearch] = useState("");
  const [doctorFilter, setDoctorFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");
  const [loginError, setLoginError] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const stored = window.localStorage.getItem("clinic-appointments");
      if (stored) setAppointments(JSON.parse(stored));
    } catch {
      setAppointments([]);
    }
  }, []);

  const handleLogin = (event) => {
    event.preventDefault();
    if (password.trim() === ADMIN_PASSWORD) {
      setAuthorized(true);
      setLoginError("");
      return;
    }

    setLoginError("Incorrect password. Please try again.");
  };

  const deleteAppointment = (id) => {
    const updated = appointments.filter((item) => item.id !== id);
    setAppointments(updated);
    try {
      window.localStorage.setItem(
        "clinic-appointments",
        JSON.stringify(updated),
      );
    } catch {
      // Ignore storage errors in restricted environments.
    }
  };

  const filteredAppointments = useMemo(() => {
    return appointments.filter((appointment) => {
      const matchesSearch = `${appointment.fullName} ${appointment.doctor}`
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesDoctor =
        doctorFilter === "All" || appointment.doctor === doctorFilter;
      const matchesDate = !dateFilter || appointment.date === dateFilter;
      return matchesSearch && matchesDoctor && matchesDate;
    });
  }, [appointments, dateFilter, doctorFilter, search]);

  const stats = useMemo(
    () => ({
      totalDoctors: doctorsData.length,
      totalAppointments: appointments.length,
      todaysAppointments: appointments.filter(
        (item) => item.date === new Date().toISOString().split("T")[0],
      ).length,
    }),
    [appointments],
  );

  if (!authorized) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-md items-center justify-center px-4 py-16">
        <div className="w-full rounded-4xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/40">
          <h1 className="text-3xl font-semibold">Admin Login</h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Use the provided password to access the dashboard.
          </p>
          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (loginError) setLoginError("");
              }}
              placeholder="Password"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
            />
            {loginError ? (
              <p className="text-sm text-rose-500">{loginError}</p>
            ) : null}
            <button
              type="submit"
              className="w-full rounded-full bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-4xl border border-slate-200 bg-white p-6 shadow-lg dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-600">
            Total Doctors
          </p>
          <p className="mt-3 text-3xl font-semibold">{stats.totalDoctors}</p>
        </div>
        <div className="rounded-4xl border border-slate-200 bg-white p-6 shadow-lg dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-600">
            Total Appointments
          </p>
          <p className="mt-3 text-3xl font-semibold">
            {stats.totalAppointments}
          </p>
        </div>
        <div className="rounded-4xl border border-slate-200 bg-white p-6 shadow-lg dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-600">
            Today&apos;s Appointments
          </p>
          <p className="mt-3 text-3xl font-semibold">
            {stats.todaysAppointments}
          </p>
        </div>
      </div>

      <div className="mt-8 rounded-4xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/40">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Appointment Management</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Search, filter, and remove appointments as needed.
            </p>
          </div>
          <div className="flex flex-col gap-3 md:flex-row">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search appointment"
              className="rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
            />
            <select
              value={doctorFilter}
              onChange={(e) => setDoctorFilter(e.target.value)}
              className="rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="All">All Doctors</option>
              {doctorsData.map((doctor) => (
                <option key={doctor.id} value={doctor.name}>
                  {doctor.name}
                </option>
              ))}
            </select>
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
            />
          </div>
        </div>
        {filteredAppointments.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500 dark:border-slate-700">
            No matching appointments.
          </div>
        ) : (
          <div className="mt-8 overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800">
                  <th className="px-2 py-3">Patient</th>
                  <th className="px-2 py-3">Doctor</th>
                  <th className="px-2 py-3">Date</th>
                  <th className="px-2 py-3">Time</th>
                  <th className="px-2 py-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredAppointments.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-slate-200 dark:border-slate-800"
                  >
                    <td className="px-2 py-3">{item.fullName}</td>
                    <td className="px-2 py-3">{item.doctor}</td>
                    <td className="px-2 py-3">{item.date}</td>
                    <td className="px-2 py-3">{item.time}</td>
                    <td className="px-2 py-3">
                      <button
                        onClick={() => deleteAppointment(item.id)}
                        className="rounded-full bg-rose-600 px-3 py-2 text-sm font-semibold text-white"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
