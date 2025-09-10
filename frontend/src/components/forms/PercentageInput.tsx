import React, { useState, useEffect } from 'react';

interface PercentageInputProps {
  value: number;
  onChange: (value: number) => void;
  label?: string;
  placeholder?: string;
  min?: number;
  max?: number;
  required?: boolean;
  disabled?: boolean;
  error?: string;
  className?: string;
}

export const PercentageInput: React.FC<PercentageInputProps> = ({
  value,
  onChange,
  label,
  placeholder = "0.00",
  min = 0,
  max = 100,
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

  const formatPercentage = (amount: string) => {
    // Remove all non-digit characters except decimal point
    const cleanValue = amount.replace(/[^\d.]/g, '');
    
    // Ensure only one decimal point
    const parts = cleanValue.split('.');
    if (parts.length > 2) {
      return parts[0] + '.' + parts.slice(1).join('');
    }
    
    // Limit decimal places to 2
    if (parts[1] && parts[1].length > 2) {
      return parts[0] + '.' + parts[1].substring(0, 2);
    }
    
    return cleanValue;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPercentage(e.target.value);
    setDisplayValue(formatted);
    
    let numericValue = parseFloat(formatted) || 0;
    
    // Enforce min/max constraints
    if (numericValue < min) numericValue = min;
    if (numericValue > max) numericValue = max;
    
    onChange(numericValue);
  };

  const handleBlur = () => {
    if (displayValue && !isNaN(parseFloat(displayValue))) {
      let formatted = parseFloat(displayValue);
      
      // Enforce min/max constraints
      if (formatted < min) formatted = min;
      if (formatted > max) formatted = max;
      
      const formattedString = formatted.toFixed(2);
      setDisplayValue(formattedString);
      onChange(formatted);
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
      <div className="relative">
        <input
          type="text"
          value={displayValue}
          onChange={handleInputChange}
          onBlur={handleBlur}
          placeholder={placeholder}
          disabled={disabled}
          className={`form-input pr-8 financial-number ${
            error ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''
          }`}
        />
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
          <span className="text-gray-500 sm:text-sm">%</span>
        </div>
      </div>
      {(min !== 0 || max !== 100) && (
        <p className="mt-1 text-xs text-gray-500">Range: {min}% - {max}%</p>
      )}
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};