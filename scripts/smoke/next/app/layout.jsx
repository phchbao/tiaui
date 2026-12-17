import '@tiaui/ui/styles.css';

export const metadata = { title: 'tiaui smoke' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
