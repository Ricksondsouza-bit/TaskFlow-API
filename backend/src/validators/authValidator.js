import { body, validationResult } from 'express-validator';

export const registerValidator = [
  body('name')
    .trim()
    .escape()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ max: 80 })
    .withMessage('Name cannot exceed 80 characters'),
  body('email')
    .trim()
    .normalizeEmail()
    .isEmail()
    .withMessage('A valid email is required'),
  body('password')
    .isStrongPassword({
      minLength: 8,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 0
    })
    .withMessage('Password must be at least 8 characters and include uppercase, lowercase, and a number')
];

export const loginValidator = [
  body('email')
    .trim()
    .normalizeEmail()
    .isEmail()
    .withMessage('A valid email is required'),
  body('password').notEmpty().withMessage('Password is required')
];

export const validateRequest = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: errors
        .array()
        .map((error) => error.msg)
        .join(', ')
    });
  }

  next();
};
