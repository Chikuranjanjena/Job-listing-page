import "./globals.css";

export const metadata = {
  title: "Job Portal",
  description: "Job listings with Next.js and plain CSS",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="container">
            <h1 className="brand">Job Portal</h1>
            <nav className="nav">
              <a href="/" className="nav-link">Jobs</a>
              {/* <a href="https://example.com" className="nav-link">About</a> */}
              <a href="/about" className="nav-link">About</a>

            </nav>
          </div>
        </header>

        <main className="container">{children}</main>

        <footer className="site-footer">
          <div className="container">
            © {new Date().getFullYear()} Job Portal
          </div>
        </footer>
      </body>
    </html>
  );
}
