import KDLogo from "@/components/KDLogo";
import Link from "next/link";
import { LayoutDashboard, FilePlus } from "lucide-react";
import "./globals.css";

export const metadata: Metadata = {
  title: "KUMDONG | ExpenseFlow",
  description: "Enterprise Grade Expense Management",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          {/* Header */}
          <header style={{
            position: 'sticky',
            top: 0,
            zIndex: 50,
            background: 'rgba(255, 255, 255, 0.92)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            borderBottom: '1px solid #e5e7eb',
            boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
          }}>
            <div className="w-full max-w-[1600px] mx-auto px-8 h-[4.5rem] flex items-center justify-between">
              <Link href="/" style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                textDecoration: 'none',
              }}>
                <KDLogo size={48} />
                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <span style={{
                    fontSize: '1.25rem',
                    fontWeight: 800,
                    color: '#111827',
                    lineHeight: 1,
                    letterSpacing: '-0.02em',
                    fontFamily: '"Outfit", sans-serif',
                  }}>
                    KUMDONG
                  </span>
                  <span style={{
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    color: '#6b7280',
                    lineHeight: 1,
                    letterSpacing: '0.05em',
                    marginTop: '0.2rem',
                    textTransform: 'uppercase',
                  }}>
                    ExpenseFlow
                  </span>
                </div>
              </Link>

              <nav style={{ display: 'flex', gap: '0.5rem' }}>
                <Link href="/" style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.625rem 1.125rem',
                  borderRadius: '0.5rem',
                  fontSize: '0.9375rem',
                  fontWeight: 500,
                  color: '#4b5563',
                  transition: 'all 0.2s',
                  textDecoration: 'none',
                }}>
                  <LayoutDashboard size={18} />
                  대시보드
                </Link>
                <Link href="/create" style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.625rem 1.125rem',
                  borderRadius: '0.5rem',
                  fontSize: '0.9375rem',
                  fontWeight: 500,
                  color: '#4b5563',
                  transition: 'all 0.2s',
                  textDecoration: 'none',
                }}>
                  <FilePlus size={18} />
                  새 지출
                </Link>
              </nav>
            </div>
          </header>

          <main className="w-full max-w-[1600px] mx-auto px-8 py-8 flex-1 flex flex-col">
            {children}
          </main>

          <footer style={{
            borderTop: '1px solid #e5e7eb',
            padding: '1.5rem 0',
            background: 'white',
          }}>
            <div className="container" style={{
              textAlign: 'center',
              fontSize: '0.875rem',
              color: '#9ca3af',
            }}>
              © {new Date().getFullYear()} ExpenseFlow. 기업 지출결의 관리 시스템
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
