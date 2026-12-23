export default function RootLayout({
  children,
   head, 
}: Readonly<{
  children: React.ReactNode;
  head: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>{head}</head>
      <body>
        {children}
      </body>
    </html>
  );
}