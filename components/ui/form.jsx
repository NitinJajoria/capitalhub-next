import React from "react";
import { Controller, FormProvider, useFormContext } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

// Provide shadcn-style form primitives for react-hook-form usage in JS.
// Exports: Form, FormField, FormItem, FormLabel, FormControl, FormMessage

export const Form = FormProvider;

const FormFieldContext = React.createContext({ name: undefined });

function useFormField() {
  const { name } = React.useContext(FormFieldContext);
  const { formState } = useFormContext();
  const error = name ? formState?.errors?.[name] : undefined;
  return { name, error };
}

export function FormField({ name, render, ...props }) {
  const { control } = useFormContext();
  return (
    <FormFieldContext.Provider value={{ name }}>
      <Controller name={name} control={control} render={render} {...props} />
    </FormFieldContext.Provider>
  );
}

export const FormItem = React.forwardRef(function FormItem(
  { className, ...props },
  ref
) {
  return <div ref={ref} className={cn("space-y-2", className)} {...props} />;
});

export const FormLabel = React.forwardRef(function FormLabel(
  { className, ...props },
  ref
) {
  const { error } = useFormField();
  return (
    <Label
      ref={ref}
      className={cn(error ? "text-red-500" : undefined, className)}
      {...props}
    />
  );
});

export const FormControl = React.forwardRef(function FormControl(
  { className, children, ...props },
  ref
) {
  return (
    <div ref={ref} className={cn(className)} {...props}>
      {children}
    </div>
  );
});

export const FormMessage = React.forwardRef(function FormMessage(
  { className, children, ...props },
  ref
) {
  const { error } = useFormField();
  const message = error?.message ? String(error.message) : children;
  if (!message) return null;
  return (
    <p ref={ref} className={cn("text-sm text-red-500", className)} {...props}>
      {message}
    </p>
  );
});