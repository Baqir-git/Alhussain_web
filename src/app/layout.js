import "./globals.css";
import ClientLayout from "@/components/ClientLayout";

export const metadata = {
  metadataBase: new URL("https://yourdomain.com"),
  title: {
    default: "Al Hussain Moving You Forward | Properties in Lahore",
    template: "%s | Al Hussain Moving You Forward",
  },
  description:
    "Discover trusted properties across Lahore with direct dealer contact via WhatsApp or email.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Al Hussain Moving You Forward",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900 antialiased">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
