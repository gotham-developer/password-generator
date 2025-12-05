export default function ThemeToggle({ themeMode, onChange }) {
  const handleChange = (e) => {
    onChange(e.target.value);
  };

  return (
    <div className='theme-toggle d-flex align-items-center gap-2'>
      <span className='small text-muted'>Theme</span>
      <select
        className='form-select form-select-sm theme-toggle-select'
        value={themeMode}
        onChange={handleChange}>
        <option value='system'>System (Default)</option>
        <option value='light'>Light</option>
        <option value='dark'>Dark</option>
      </select>
    </div>
  );
}
