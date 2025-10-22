export default function Header() {
  return (
    <header className="header">
      <div className="brand">
        {/* Put the SVG file in /public so this path works */}
        <img
          className="brand-icon"
          src="/burger-svgrepo-com.svg"
          alt=""
          aria-hidden="true"
        />
        <h1 className="brand-title">Eat n Split</h1>
      </div>
    </header>
  );
}
