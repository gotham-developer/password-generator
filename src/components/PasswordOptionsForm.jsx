export default function PasswordOptionsForm({ options, onChange }) {
  const toggle = (key) => (e) => onChange(key, e.target.checked);

  return (
    <div className='row g-2 mb-3'>
      <div className='col-12 col-sm-6'>
        <div className='form-check form-switch option-switch'>
          <input
            className='form-check-input'
            type='checkbox'
            id='uppercase'
            checked={options.includeUppercase}
            onChange={toggle('includeUppercase')}
          />
          <label className='form-check-label' htmlFor='uppercase'>
            Include uppercase (A–Z)
          </label>
        </div>
      </div>

      <div className='col-12 col-sm-6'>
        <div className='form-check form-switch option-switch'>
          <input
            className='form-check-input'
            type='checkbox'
            id='lowercase'
            checked={options.includeLowercase}
            onChange={toggle('includeLowercase')}
          />
          <label className='form-check-label' htmlFor='lowercase'>
            Include lowercase (a–z)
          </label>
        </div>
      </div>

      <div className='col-12 col-sm-6'>
        <div className='form-check form-switch option-switch'>
          <input
            className='form-check-input'
            type='checkbox'
            id='numbers'
            checked={options.includeNumbers}
            onChange={toggle('includeNumbers')}
          />
          <label className='form-check-label' htmlFor='numbers'>
            Include numbers (0–9)
          </label>
        </div>
      </div>

      <div className='col-12 col-sm-6'>
        <div className='form-check form-switch option-switch'>
          <input
            className='form-check-input'
            type='checkbox'
            id='symbols'
            checked={options.includeSymbols}
            onChange={toggle('includeSymbols')}
          />
          <label className='form-check-label' htmlFor='symbols'>
            Include symbols (!@#$…)
          </label>
        </div>
      </div>
    </div>
  );
}
