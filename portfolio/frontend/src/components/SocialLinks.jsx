import socials from "../data/socials";

export default function SocialLinks() {
  return (
    <ul className="socials">
      {socials.map(({ id, label, href, path }) => (
        <li key={id}>
          <a className="social" href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={path} /></svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
