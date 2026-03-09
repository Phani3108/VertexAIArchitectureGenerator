import type { Metadata } from 'next';
import ThemeRegistry from '@/components/ThemeRegistry';
import './globals.css';

export const metadata: Metadata = {
  title: 'Vertex AI Architecture Generator',
  description: 'Generate production-grade AI architectures on Google Cloud',
  authors: [{ name: 'Phani Marupaka', url: 'https://linkedin.com/in/phani-marupaka' }],
  creator: 'Phani Marupaka',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>
          {children}
          <footer
            style={{
              textAlign: 'center',
              padding: '16px 12px',
              borderTop: '1px solid #e2e8f0',
              fontSize: '0.75rem',
              color: '#94a3b8',
              letterSpacing: '0.01em',
            }}
          >
            Created &amp; developed by{' '}
            <a
              href="https://linkedin.com/in/phani-marupaka"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#7c3aed', textDecoration: 'none' }}
            >
              Phani Marupaka
            </a>
            <br />
            <span style={{ fontSize: '0.7rem' }}>
              &copy; {new Date().getFullYear()} Phani Marupaka. All rights reserved.
            </span>
          </footer>
        </ThemeRegistry>
      </body>
    </html>
  );
}
