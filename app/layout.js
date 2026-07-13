import "@/styles/globals.css";
import SiteLayout from "@/components/SiteLayout";

export const metadata = {
  title: "Northstar Clinic",
  description:
    "Modern clinic website for appointments, doctors, departments, and care.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  );
}
