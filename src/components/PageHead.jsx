export default function PageHead({ title, children }) {
  return (
    <header className="head">
      <div className="wrap">
        <h1>{title}</h1>
        {children && <p>{children}</p>}
      </div>
    </header>
  );
}
