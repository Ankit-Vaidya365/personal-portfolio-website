export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-inner">
        <span>© {new Date().getFullYear()} Ankit Vaidya</span>
        <a href="#home">Back to top</a>
      </div>
    </footer>
  );
}
