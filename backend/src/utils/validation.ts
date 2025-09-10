import Joi from 'joi';

export const registerSchema = Joi.object({
  name: Joi.string().min(2).max(50).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$')).required()
    .messages({
      'string.pattern.base': 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'
    })
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

export const financialProfileSchema = Joi.object({
  monthlyIncome: Joi.number().positive().required(),
  monthlyExpenses: Joi.number().positive().required(),
  totalDebt: Joi.number().min(0).optional(),
  emergencyFund: Joi.number().min(0).optional(),
  creditScore: Joi.number().min(300).max(850).optional(),
  savingsGoal: Joi.number().min(0).optional(),
  retirementSavings: Joi.number().min(0).optional()
});

export const validateRequest = (schema: Joi.ObjectSchema) => {
  return (req: any, res: any, next: any) => {
    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        error: 'Validation failed',
        details: error.details.map(detail => detail.message)
      });
    }
    next();
  };
};