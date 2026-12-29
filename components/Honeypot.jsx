// A field only bots fill in. It's hidden from sight, the keyboard and screen
// readers, and lib/formGuard.js turns away any post that has something in it.
export default function Honeypot({ value, onChange }) {
  return (
    <div aria-hidden="true" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clipPath: 'inset(50%)' }}>
      <input type="text" name="hp" tabIndex={-1} autoComplete="off" aria-label="Leave this empty" value={value} onChange={onChange} />
    </div>
  );
}
