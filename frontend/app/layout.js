import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import { NavbarWrapper } from "./components/NavbarWrapper";
import { AuthProvider } from "./providers";

export const metadata = {
  title: "Employee Management",
  description: "Professional Employee Management System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Employee Management</title>
      </head>
      <body
        style={{
          backgroundColor: "transparent",
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
        }}
      >
        <AuthProvider>
          <NavbarWrapper />
          <main style={{ flex: 1 }}>
            <div
              className="container-fluid"
              style={{
                padding: "2.5rem 3rem",
                maxWidth: "1400px",
                margin: "0 auto",
              }}
            >
              {children}
            </div>
          </main>
          <footer
            style={{
              backgroundColor: "#0f172a",
              color: "#94a3b8",
              textAlign: "center",
              padding: "2rem 0",
              marginTop: "auto",
              borderTop: "1px solid #e2e8f0",
              fontSize: "0.875rem",
            }}
          >
            <p style={{ marginBottom: 0 }}>
              © 2025 Arafil Azmi. All rights reserved.
            </p>
          </footer>
        </AuthProvider>
      </body>
    </html>
  );
}
