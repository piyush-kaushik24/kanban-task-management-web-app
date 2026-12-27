"use client";
import FormSubmit from "@/components/buttons/FormSubmit";
import VisibilityButton from "@/components/buttons/VisibilityButton";
import Input from "@/components/Input";
import { ICON } from "@/components/Icons";
import { signup } from "@/lib/auth";
import { FormError } from "@/types/types";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import ErrorMessage from "./ErrorMessage";

function SignUpForm() {
  const [error, setError] = useState<FormError | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [isHidden, setIsHidden] = useState({
    password: true,
    confirmPassword: true,
  });
  async function handleSignUP(formData: FormData) {
    setError(null);
    console.log("Signup submitted");

    const result = await signup(formData);
    if (result?.error) {
      setError(result.error);
    }
    if (!result?.error) {
      setForm({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
    }
  }

  return (
    <main className="bg-page mx-auto flex min-h-screen items-center py-4">
      <div className="bg-card space-y-6 rounded-2xl p-6">
        <div className="flex justify-center">
          <Image
            width={153}
            height={26}
            src={ICON.logoDark}
            alt=""
            className="h-6 w-auto"
          />
        </div>
        <div>
          <h1 className="text-2xl font-bold">Join Khanban now!</h1>
          <p className="text-text-muted font-medium">
            Create your account to start managing your tasks
          </p>
        </div>

        <form
          action={handleSignUP}
          onSubmit={() => setError(null)}
          className="flex flex-col gap-4"
        >
          {error?.form && <ErrorMessage message={error.form} />}

          <Input
            id="name"
            name="name"
            type="text"
            value={form.name}
            placeholder="Piyush Kaushik"
            label="Full Name"
            onChange={(e) => {
              if (error) {
                setError({ ...error, name: "" });
              }
              setForm({ ...form, name: e.target.value });
            }}
            errorMessage={error?.name}
          />

          <Input
            id="email"
            name="email"
            type="email"
            value={form.email}
            placeholder="piyush2@go.com"
            label="Email Address"
            onChange={(e) => {
              if (error) {
                setError({ ...error, email: "" });
              }
              setForm({ ...form, email: e.target.value });
            }}
            errorMessage={error?.email}
          />
          <div className="relative">
            <Input
              id="password"
              name="password"
              type={isHidden.password ? "password" : "text"}
              value={form.password}
              placeholder="Must be 8 characters"
              label="Password"
              onChange={(e) => {
                if (error) {
                  setError({ ...error, password: "" });
                }
                setForm({ ...form, password: e.target.value });
              }}
              errorMessage={error?.password}
            />
            <VisibilityButton
              aria-label={`${isHidden ? "Show password" : "Hide password"}`}
              onClick={() =>
                setIsHidden({ ...isHidden, password: !isHidden.password })
              }
              icon={isHidden.password ? ICON.showSidebar : ICON.hideSidebar}
            />
          </div>
          <div className="relative">
            <Input
              id="confirm-password"
              name="confirmPassword"
              type={isHidden.confirmPassword ? "password" : "text"}
              value={form.confirmPassword}
              placeholder="Please confirm the password"
              label="Confirm Password"
              onChange={(e) => {
                if (error) {
                  setError({ ...error, confirmPassword: "" });
                }
                setForm({ ...form, confirmPassword: e.target.value });
              }}
              errorMessage={error?.confirmPassword}
            />
            <VisibilityButton
              aria-label={`${isHidden ? "Show password" : "Hide password"}`}
              onClick={() =>
                setIsHidden({
                  ...isHidden,
                  confirmPassword: !isHidden.confirmPassword,
                })
              }
              icon={
                isHidden.confirmPassword ? ICON.showSidebar : ICON.hideSidebar
              }
            />
          </div>
          <p>
            Already have an account?
            <Link href={"/login"} className="text-brand font-medium underline">
              Login
            </Link>
          </p>
          <div className="flex justify-center">
            <FormSubmit text="Signing In...">
              {error?.form ? "Try again" : "Create Your Account"}
            </FormSubmit>
          </div>
        </form>
      </div>
    </main>
  );
}

export default SignUpForm;
