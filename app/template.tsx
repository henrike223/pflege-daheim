// Sanfter Seitenübergang per CSS (läuft auch ohne JavaScript, aus bei reduzierter Bewegung).
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
