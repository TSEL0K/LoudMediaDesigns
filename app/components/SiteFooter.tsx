export default function SiteFooter(){
  return (
    <footer className="footer">
      <a className="brand" href="#top" aria-label="Loud Media & Designs">
        <img src="/loud-media-logo.png" alt="Loud Media & Designs" />
      </a>
      <p>© {new Date().getFullYear()} Loud Media & Designs. Όλα τα δικαιώματα διατηρούνται.</p>
      <a className="text-link" href="#top">Πάνω στην σελίδα</a>
    </footer>
  );
}
