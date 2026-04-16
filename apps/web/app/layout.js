import "./globals.css";

export const metadata = {
  title: "Eileithyia Doctor Console",
  description: "Maternal-Link Band Monitoring Demo"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
