import "./globals.css";
import { Sidebar } from "@/components/sidebar";

export const metadata = { title: "CareerOS", description: "AI-powered job search CRM" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="flex">
          <Sidebar />
          <main className="flex-1 p-8">{children}</main>
        </div>
      </body>
    </html>
  );
}
