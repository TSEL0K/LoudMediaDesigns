export default function SiteFooter() {
  return (
    <footer className="footer">
      <a className="brand" href="#top" aria-label="Loud Media & Designs">
        <img src="/loud-media-logo.png" alt="Loud Media & Designs" />
      </a>
      <p>© {new Date().getFullYear()} Loud Media & Designs. All rights reserved.</p>
      <a className="text-link" href="#top">
        Back to top
      </a>
    </footer>
  );
}
