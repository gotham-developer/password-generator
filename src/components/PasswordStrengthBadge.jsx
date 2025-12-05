import zxcvbn from 'zxcvbn';

export default function PasswordStrengthBadge({ password }) {
  if (!password) {
    return <span className='badge bg-secondary'>Strength: n/a</span>;
  }

  const result = zxcvbn(password);
  const score = result.score; // 0–4

  const levels = [
    {
      label: 'Very weak',
      variant: 'danger',
      description: 'Easily guessable',
    },
    {
      label: 'Weak',
      variant: 'danger',
      description: 'Can be cracked quickly',
    },
    {
      label: 'Fair',
      variant: 'warning',
      description: 'Okay, but could be stronger',
    },
    {
      label: 'Strong',
      variant: 'success',
      description: 'Good for most uses',
    },
    {
      label: 'Very strong',
      variant: 'primary',
      description: 'Hard to crack',
    },
  ];

  const { label, variant, description } = levels[score] || levels[0];

  return (
    <span className={`badge bg-${variant} password-strength-badge`}>
      Strength: {label}
      <span className='d-none d-sm-inline'> · {description}</span>
    </span>
  );
}
