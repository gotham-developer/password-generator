import { useState } from 'react';
import { generatePassword } from '../utils/passwordGenerator.js';
import { clampPasswordLength } from '../utils/validation.js';
import { copyToClipboard } from '../utils/clipboard.js';

const DEFAULT_OPTIONS = {
  length: 12,
  includeUppercase: true,
  includeLowercase: true,
  includeNumbers: true,
  includeSymbols: true,
};

export function usePasswordGenerator() {
  const [options, setOptions] = useState(DEFAULT_OPTIONS);
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  const updateLength = (value) => {
    const clamped = clampPasswordLength(value);
    setOptions((prev) => ({ ...prev, length: clamped }));
  };

  const updateOption = (key, value) => {
    setOptions((prev) => ({ ...prev, [key]: value }));
  };

  const handleGenerate = () => {
    try {
      setError(null);
      const newPassword = generatePassword(options);
      setPassword(newPassword);
      setCopied(false);
    } catch (err) {
      setError(err.message);
      setPassword('');
    }
  };

  const handleCopy = async () => {
    try {
      await copyToClipboard(password);
      setCopied(true);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleReset = () => {
    setOptions(DEFAULT_OPTIONS);
    setPassword('');
    setError(null);
    setCopied(false);
  };

  return {
    options,
    password,
    error,
    copied,
    updateLength,
    updateOption,
    handleGenerate,
    handleCopy,
    handleReset,
  };
}
