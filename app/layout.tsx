import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WorkProof – Prevent Billing Disputes with Time Tracking Evidence",
  description: "Automatic screen capture and timestamped proof-of-work reports for freelancers. Stop billing disputes before they start."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c75b23c9-225f-4cca-a130-e347adfb3e37"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
