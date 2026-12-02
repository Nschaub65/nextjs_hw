import "./globals.css";

export const metadata = {
  title: "NextJS Homework",
  description: "Counter, GitHub link, and store pages",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
