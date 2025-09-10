import React from 'react';

interface HealthScoreGaugeProps {
  score: number;
  size?: 'small' | 'medium' | 'large';
  showLabel?: boolean;
  className?: string;
}

export const HealthScoreGauge: React.FC<HealthScoreGaugeProps> = ({
  score,
  size = 'medium',
  showLabel = false,
  className = '',
}) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-blue-600';
    if (score >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Poor';
  };

  const getStrokeColor = (score: number) => {
    if (score >= 80) return '#059669';
    if (score >= 60) return '#3B82F6';
    if (score >= 40) return '#D97706';
    return '#DC2626';
  };

  const sizeConfig = {
    small: { radius: 40, strokeWidth: 6, fontSize: 'text-lg' },
    medium: { radius: 60, strokeWidth: 8, fontSize: 'text-2xl' },
    large: { radius: 80, strokeWidth: 10, fontSize: 'text-4xl' },
  };

  const config = sizeConfig[size];
  const normalizedRadius = config.radius - config.strokeWidth * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDasharray = `${circumference} ${circumference}`;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="relative">
        <svg
          height={config.radius * 2}
          width={config.radius * 2}
          className="transform -rotate-90"
        >
          {/* Background circle */}
          <circle
            stroke="#E5E7EB"
            fill="transparent"
            strokeWidth={config.strokeWidth}
            r={normalizedRadius}
            cx={config.radius}
            cy={config.radius}
          />
          {/* Progress circle */}
          <circle
            stroke={getStrokeColor(score)}
            fill="transparent"
            strokeWidth={config.strokeWidth}
            strokeDasharray={strokeDasharray}
            style={{ strokeDashoffset }}
            strokeLinecap="round"
            r={normalizedRadius}
            cx={config.radius}
            cy={config.radius}
            className="transition-all duration-500 ease-out"
          />
        </svg>
        {/* Score text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`font-bold ${config.fontSize} ${getScoreColor(score)} financial-number`}>
            {score}
          </span>
          {showLabel && (
            <span className={`text-sm font-medium ${getScoreColor(score)} mt-1`}>
              {getScoreLabel(score)}
            </span>
          )}
        </div>
      </div>
      {showLabel && (
        <div className="text-center mt-3">
          <h3 className="text-lg font-semibold text-gray-900">Financial Health Score</h3>
          <p className="text-sm text-gray-600 mt-1">Based on your current financial profile</p>
        </div>
      )}
    </div>
  );
};