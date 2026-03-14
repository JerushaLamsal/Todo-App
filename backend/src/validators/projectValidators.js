import { body } from "express-validator";

export const createProjectValidator = [
  body("name").trim().notEmpty().withMessage("Project name is required"),
  body("color")
    .optional()
    .matches(/^#([0-9a-fA-F]{3}){1,2}$/)
    .withMessage("Color must be a valid hex value"),
];
