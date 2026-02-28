import { useEffect, useState } from "react";
import { iProfileSetupForm } from "pages/Landing/CreateAccount/CreateAccountSetup/ProfileSetup/ProfileSetup";
import { useDebouncedValue } from "./useDebouncedValue";
import { validateUserEmailExists } from "services/auth";
import { UseFormClearErrors, UseFormSetError } from "react-hook-form";

export function useEmailValidationExistence(
  email: string,
  setError: UseFormSetError<iProfileSetupForm>,
  clearErrors: UseFormClearErrors<iProfileSetupForm>
) {
  const [isValidating, setIsValidating] = useState(false);
  const debouncedEmail = useDebouncedValue(email, 500);
  
  useEffect(() => {
    if (!debouncedEmail) {
      clearErrors("emailAddress");
      return;
    }
  
    let cancelled = false;
    const validate = async () => {
      setIsValidating(true);
      try {
        const resp = await validateUserEmailExists({ email: debouncedEmail });
        if (cancelled) return; 
        if (resp.isExists && resp.success) {
          setError("emailAddress", {
            type: "manual",
            message: resp.message,
          });
        } else {
          clearErrors("emailAddress");
        }
      } catch (err) {
        console.error(err);
      } finally {
        if (!cancelled) setIsValidating(false);
      }
    };  

    validate();
    return () => {
      cancelled = true;
    };
  }, [debouncedEmail, setError, clearErrors]);
  
  return isValidating;
}
