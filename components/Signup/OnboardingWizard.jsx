"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

const basicSchema = z.object({
  firstName: z.string().min(1, "Required"),
  lastName: z.string().min(1, "Required"),
  phone: z.string().min(7, "Invalid phone"),
  jobTitle: z.string().min(2, "Required"),
});

const companySchema = z.object({
  companyName: z.string().min(2, "Required"),
  companySize: z.string().min(1, "Required"),
  industry: z.string().min(2, "Required"),
  country: z.string().min(2, "Required"),
});

export default function OnboardingWizard({ open, onClose, defaultValues = {}, onComplete }) {
  const [step, setStep] = useState(0);

  const formBasic = useForm({
    resolver: zodResolver(basicSchema),
    defaultValues: {
      firstName: defaultValues.firstName || "",
      lastName: defaultValues.lastName || "",
      phone: defaultValues.phone || "",
      jobTitle: defaultValues.jobTitle || "",
    },
  });

  const formCompany = useForm({
    resolver: zodResolver(companySchema),
    defaultValues: {
      companyName: defaultValues.companyName || "",
      companySize: defaultValues.companySize || "",
      industry: defaultValues.industry || "",
      country: defaultValues.country || "",
    },
  });

  const nextStep = async () => {
    const valid = await formBasic.trigger();
    if (valid) setStep(1);
  };

  const finish = async () => {
    const valid = await formCompany.trigger();
    if (!valid) return;
    const payload = {
      ...formBasic.getValues(),
      ...formCompany.getValues(),
      email: defaultValues.email,
      oauthProvider: defaultValues.oauthProvider,
      oauthId: defaultValues.oauthId,
    };
    onComplete?.(payload);
  };

  return (
    <Dialog open={open} onOpenChange={(v) => (!v ? onClose?.() : null)}>
      <DialogContent className="sm:max-w-[650px] bg-slate-800">
        <DialogHeader>
          <DialogTitle>
            {step === 0 ? "Basic details" : "Company details"}
          </DialogTitle>
        </DialogHeader>

        {step === 0 ? (
          <Form {...formBasic}>
            <form className="grid grid-cols-1 gap-4">
              <FormField name="firstName" control={formBasic.control} render={({ field }) => (
                <FormItem>
                  <FormLabel>First name</FormLabel>
                  <FormControl>
                    <Input placeholder="John" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />

              <FormField name="lastName" control={formBasic.control} render={({ field }) => (
                <FormItem>
                  <FormLabel>Last name</FormLabel>
                  <FormControl>
                    <Input placeholder="Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />

              <FormField name="phone" control={formBasic.control} render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone</FormLabel>
                  <FormControl>
                    <Input placeholder="+1 555 0100" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />

              <FormField name="jobTitle" control={formBasic.control} render={({ field }) => (
                <FormItem>
                  <FormLabel>Job title</FormLabel>
                  <FormControl>
                    <Input placeholder="Founder / CTO" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </form>
          </Form>
        ) : (
          <Form {...formCompany}>
            <form className="grid grid-cols-1 gap-4">
              <FormField name="companyName" control={formCompany.control} render={({ field }) => (
                <FormItem>
                  <FormLabel>Company name</FormLabel>
                  <FormControl>
                    <Input placeholder="Acme Inc." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />

              <FormField name="companySize" control={formCompany.control} render={({ field }) => (
                <FormItem>
                  <FormLabel>Company size</FormLabel>
                  <FormControl>
                    <Input placeholder="10–50" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />

              <FormField name="industry" control={formCompany.control} render={({ field }) => (
                <FormItem>
                  <FormLabel>Industry</FormLabel>
                  <FormControl>
                    <Input placeholder="SaaS" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />

              <FormField name="country" control={formCompany.control} render={({ field }) => (
                <FormItem>
                  <FormLabel>Country</FormLabel>
                  <FormControl>
                    <Input placeholder="United States" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </form>
          </Form>
        )}

        <DialogFooter>
          {step === 0 ? (
            <Button onClick={nextStep}>Continue</Button>
          ) : (
            <>
              <Button variant="ghost" onClick={() => setStep(0)}>Back</Button>
              <Button onClick={finish}>Finish</Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}