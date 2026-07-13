"use client";

import { useEffect, useState } from "react";

export default function AppointmentHistoryPage() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const stored = window.localStorage.getItem("clinic-appointments");
      if (stored) setAppointments(JSON.parse(stored));
    } catch {
      setAppointments([]);
    }
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-4xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/40">
        <h1 className="text-3xl font-semibold">Appointment History</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          All successful bookings are stored in your browser for reference.
        </p>
        {appointments.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500 dark:border-slate-700">
            No appointments saved yet.
          </div>
        ) : (
          <div className="mt-8 overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800">
                  <th className="px-2 py-3">Name</th>
                  <th className="px-2 py-3">Doctor</th>
                  <th className="px-2 py-3">Date</th>
                  <th className="px-2 py-3">Time</th>
                  <th className="px-2 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-slate-200 dark:border-slate-800"
                  >
                    <td className="px-2 py-3">{item.fullName}</td>
                    <td className="px-2 py-3">{item.doctor}</td>
                    <td className="px-2 py-3">{item.date}</td>
                    <td className="px-2 py-3">{item.time}</td>
                    <td className="px-2 py-3">
                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                        {item.status}
                      </span>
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
