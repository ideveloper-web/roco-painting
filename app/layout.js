export const metadata = {
  title: "ROCO Painting",
  description: "Painting services website"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
