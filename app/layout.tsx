import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/eb-garamond";
import "@fontsource-variable/eb-garamond/wght-italic.css";
import "./styles.css";

export const metadata: Metadata = {
  title: "Diell Hotel | Beachfront stays in Durrës, Albania",
  description:
    "Explore the rooms at Diell Hotel on Durrës Beach. Enjoy a private beach, a seafront terrace and breakfast by the Adriatic. Ask us about your dates.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
