import "./globals.css";
import { ComplaintProvider } from "@/context/ComplaintContext";

export const metadata = {
  title: "FixMyCampus",
  description: "Smart Campus Issue Reporting System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ComplaintProvider>
          {children}
        </ComplaintProvider>
      </body>
    </html>
  );
}