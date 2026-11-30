"use client";
import FormSubmit from "@/components/buttons/FormSubmit";
import Input from "@/components/Input";
import { ICON } from "@/constants/Icons";
import { signup } from "@/lib/auth";
import { FormError } from "@/types/types";
import Image from "next/image";
import { useState } from "react";

function SignUp() {
  const [error, setError] = useState<FormError | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  async function handleSignUP(formData: FormData) {
    setError(null);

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
    <main className="bg-page space-y-6 p-6">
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
        <h1 className="text-2xl">Join Khanban now!</h1>
        <p>Create your account to start managing your tasks</p>
      </div>

      <form action={handleSignUP} className="flex flex-col gap-4">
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
          formError={error}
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
          formError={error}
          errorMessage={error?.email}
        />

        <Input
          id="password"
          name="password"
          type="password"
          value={form.password}
          placeholder="Must be 8 characters"
          label="Password"
          onChange={(e) => {
            if (error) {
              setError({ ...error, password: "" });
            }
            setForm({ ...form, password: e.target.value });
          }}
          formError={error}
          errorMessage={error?.password}
        />

        <Input
          id="confirm-password"
          name="confirmPassword"
          type="password"
          value={form.confirmPassword}
          placeholder="Please confirm the password"
          label="Confirm Password"
          onChange={(e) => {
            if (error) {
              setError({ ...error, confirmPassword: "" });
            }
            setForm({ ...form, confirmPassword: e.target.value });
          }}
          formError={error}
          errorMessage={error?.confirmPassword}
        />
        <div className="flex justify-center">
          <FormSubmit>Create Your Account</FormSubmit>
        </div>
      </form>
    </main>
  );
}

export default SignUp;
