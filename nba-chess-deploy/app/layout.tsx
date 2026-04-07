export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh">
      <body style={{ background: "#000", color: "#fff", padding: "20px" }}>
        <h1>NBA2K26 铲铲王朝</h1>
        {children}
      </body>
    </html>
  );
}