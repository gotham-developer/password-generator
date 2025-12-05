import { usePasswordGenerator } from '../hooks/usePasswordGenerator.js';
import PasswordDisplay from './PasswordDisplay.jsx';
import PasswordOptionsForm from './PasswordOptionsForm.jsx';
import PasswordLengthControl from './PasswordLengthControl.jsx';
import PasswordStrengthBadge from './PasswordStrengthBadge.jsx';
import ThemeToggle from './ThemeToggle.jsx';

export default function PasswordGeneratorCard({ themeMode, onChangeThemeMode }) {
  const {
    options,
    password,
    error,
    copied,
    updateLength,
    updateOption,
    handleGenerate,
    handleCopy,
    handleReset,
  } = usePasswordGenerator();

  return (
    <div className='card shadow-lg password-card'>
      <div className='card-body password-card-body'>
        {/* Header: title + theme selector */}
        <div className='d-flex flex-column flex-sm-row justify-content-between align-items-start gap-3 mb-3'>
          <div>
            <h1 className='h3 fw-bold mb-1 heading-title'>
              Generate <span className='text-accent'>Secure Password</span>
            </h1>
            <p className='text-muted small mb-0'>
              Customize length and character types. Copy with one click.
            </p>
          </div>

          <ThemeToggle themeMode={themeMode} onChange={onChangeThemeMode} />
        </div>

        <PasswordDisplay password={password} copied={copied} onCopy={handleCopy} />

        <div className='mb-3'>
          <PasswordStrengthBadge password={password} />
        </div>

        <PasswordLengthControl length={options.length} onChange={updateLength} />

        <PasswordOptionsForm options={options} onChange={updateOption} />

        {error && <div className='alert alert-danger py-2 mt-2 small mb-0'>{error}</div>}

        <div className='d-flex flex-column flex-sm-row gap-2 mt-4'>
          <button
            className='btn btn-accent flex-grow-1'
            type='button'
            onClick={handleGenerate}>
            Generate Password
          </button>

          <button className='btn btn-ghost-secondary' type='button' onClick={handleReset}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
