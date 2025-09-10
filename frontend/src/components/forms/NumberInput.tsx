import React, { useState, useEffect } from 'react';

interface NumberInputProps {
  value: number;
  onChange: (value: number) => void;
  label?: string;
  placeholder?: string;
  min?: number;
  max?: number;
  step?: number;
  required?: boolean;
  disabled?: boolean;
  error?: string;
  className?: string;
}

export const NumberInput: React.FC<NumberInputProps> = ({
  value,
  onChange,
  label,
  placeholder = "0",
  min,
  max,
  step = 1,
  required = false,
  disabled = false,
  error,
  className = "",
}) => {
  const [displayValue, setDisplayValue] = useState('');

  useEffect(() => {
    if (value === 0) {
      setDisplayValue('');
    } else {
      setDisplayValue(value.toString());
    }
  }, [value]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    
    // Allow empty input
    if (inputValue === '') {
      setDisplayValue('');
      onChange(0);
      return;
    }
    
    // Only allow numeric input
    if (!/^\d*\.?\d*$/.test(inputValue)) {
      return;
    }
    
    setDisplayValue(inputValue);
    
    const numericValue = parseFloat(inputValue) || 0;
    onChange(numericValue);
  };

  const handleBlur = () => {
    if (displayValue && !isNaN(parseFloat(displayValue))) {
      let numericValue = parseFloat(displayValue);
      
      // Enforce min/max constraints
      if (min !== undefined && numericValue < min) numericValue = min;
      if (max !== undefined && numericValue > max) numericValue = max;
      
      setDisplayValue(numericValue.toString());
      onChange(numericValue);
    }
  };

  return (
    <div className={className}>
      {label && (
        <label className="form-label">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <input
        type="text"
        value={displayValue}
        onChange={handleInputChange}
        onBlur={handleBlur}
        placeholder={placeholder}
        disabled={disabled}
        className={`form-input financial-number ${
          error ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''
        }`}
      />
      {(min !== undefined || max !== undefined) && (
        <p className="mt-1 text-xs text-gray-500">
          Range: {min ?? 'No minimum'} - {max ?? 'No maximum'}
        </p>
      )}
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};