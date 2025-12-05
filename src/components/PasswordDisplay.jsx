export default function PasswordDisplay({ password, copied, onCopy }) {
  return (
    <div className='password-display mb-3 mt-3'>
      <input
        type='text'
        className='password-input'
        value={password}
        readOnly
        placeholder='Click Generate to create a password'
      />

      <button
        className={`password-copy-btn ${copied ? 'copied' : ''}`}
        type='button'
        onClick={onCopy}
        disabled={!password}>
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
}
