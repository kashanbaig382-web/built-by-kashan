
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

export const metadata = {
  title: "Built by Kashan® | Digital Experiences",
  description:
    "Built by Kashan is an independent web design and development studio creating modern digital experiences for ambitious businesses.",
  keywords: [
    "Built by Kashan",
    "Website Redesign",
    "Web Development",
    "Shopify Design",
    "Web Designer",
  ],
  authors: [{ name: "Kashan" }],
  openGraph: {
    title: "Built by Kashan®",
    description:
      "We design and develop digital experiences that move businesses forward.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CustomCursor />
        {children}
        </body>
    </html>
  );
}
