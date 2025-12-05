const UPPERCASE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE_CHARS = 'abcdefghijklmnopqrstuvwxyz';
const NUMBER_CHARS = '0123456789';
const SYMBOL_CHARS = '!@#$%^&*()_+[]<>/?-=+~|{}';

function getRandomChar(charset) {
  const index = Math.floor(Math.random() * charset.length);
  return charset[index];
}

export function generatePassword(options) {
  const { length, includeUppercase, includeLowercase, includeNumbers, includeSymbols } =
    options;

  if (length < 1 || length > 50) {
    throw new Error('Password length must be between 1 and 50.');
  }

  const selectedSets = [];

  if (includeUppercase) selectedSets.push(UPPERCASE_CHARS);
  if (includeLowercase) selectedSets.push(LOWERCASE_CHARS);
  if (includeNumbers) selectedSets.push(NUMBER_CHARS);
  if (includeSymbols) selectedSets.push(SYMBOL_CHARS);

  if (selectedSets.length === 0) {
    throw new Error('Select at least one character type.');
  }

  const passwordChars = [];

  selectedSets.forEach((set) => passwordChars.push(getRandomChar(set)));

  const allChars = selectedSets.join('');

  while (passwordChars.length < length) {
    passwordChars.push(getRandomChar(allChars));
  }

  // Shuffle (Fisher–Yates)
  for (let i = passwordChars.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [passwordChars[i], passwordChars[j]] = [passwordChars[j], passwordChars[i]];
  }

  return passwordChars.join('');
}
