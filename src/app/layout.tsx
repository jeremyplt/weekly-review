export const metadata = { title: 'Weekly Review', description: 'Structured weekly review for creators' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body style={{ margin: 0, fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif', background: '#0a0a0a', color: '#ededed' }}>{children}</body></html>);
}
