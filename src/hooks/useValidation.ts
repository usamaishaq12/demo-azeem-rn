import { useState, useCallback, useEffect } from 'react';
import * as yup from 'yup';

// Define types for validation errors and form values
type ValidationResult = { error: string | null };
type FormValidationResult = { errors: Record<string, string> | null };

// Custom hook
export const useValidation = <T extends Record<string, any>>(
   validationSchema: yup.ObjectSchema<T>,
) => {
   const [isFormValid, setIsFormValid] = useState(false); // Track form validity
   const [errors, setErrors] = useState<Record<string, string>>({}); // Track errors

   // Function to validate a single field
   const validateField = useCallback(
      async (fieldName: keyof T, value: any): Promise<ValidationResult> => {
         try {
            await validationSchema.validateAt(fieldName as string, {
               [fieldName]: value,
            });
            return { error: null }; // No errors
         } catch (error: any) {
            return { error: error.message }; // Return validation error
         }
      },
      [validationSchema],
   );

   // Function to validate the entire form
   const validateForm = useCallback(
      async (formValues: T): Promise<FormValidationResult> => {
         try {
            await validationSchema.validate(formValues, { abortEarly: false });
            return { errors: null }; // No errors
         } catch (validationErrors: any) {
            const errors = validationErrors.inner.reduce(
               (acc: Record<string, string>, err: any) => {
                  acc[err.path] = err.message;
                  return acc;
               },
               {},
            );
            return { errors }; // Return all validation errors
         }
      },
      [validationSchema],
   );

   // Function to validate the entire form and track its validity
   const validateEntireForm = useCallback(
      async (formValues: T) => {
         const { errors } = await validateForm(formValues);
         if (errors) {
            setErrors(errors);
            setIsFormValid(false); // Form is invalid
         } else {
            setErrors({});
            setIsFormValid(true); // Form is valid
         }
      },
      [validateForm],
   );

   return {
      validateField,
      validateForm,
      validateEntireForm,
      isFormValid,
      errors,
   };
};
