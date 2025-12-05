export default function PasswordLengthControl({ length, onChange }) {
  const handleRangeChange = (e) => onChange(Number(e.target.value));
  const handleNumberChange = (e) => {
    const value = Number(e.target.value);
    if (!Number.isNaN(value)) onChange(value);
  };

  return (
    <div className='mb-3'>
      <div className='d-flex justify-content-between align-items-center mb-2'>
        <label className='form-label mb-0'>Password length</label>
        <input
          type='number'
          className='form-control form-control-sm length-input'
          min={1}
          max={50}
          value={length}
          onChange={handleNumberChange}
        />
      </div>

      <input
        type='range'
        className='form-range'
        min={1}
        max={50}
        value={length}
        onChange={handleRangeChange}
      />
      <div className='d-flex justify-content-between small text-muted'>
        <span>1</span>
        <span>50</span>
      </div>
    </div>
  );
}
