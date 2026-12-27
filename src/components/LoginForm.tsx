"use client";
import FormSubmit from "@/components/buttons/FormSubmit";
import VisibilityButton from "@/components/buttons/VisibilityButton";
import Input from "@/components/Input";
import { ICON } from "@/components/Icons";
import { login } from "@/lib/auth";
import { FormError } from "@/types/types";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import ErrorMessage from "./ErrorMessage";

function LoginForm() {
  const [error, setError] = useState<FormError | null>(null);
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [isHidden, setIsHidden] = useState(true);
  async function handleLogin(formdata: FormData) {
    setError(null);
    const result = await login(formdata);
    if (result?.error) {
      setError(result.error);
    }
  }
  return (
    <main className="bg-page mx-auto flex min-h-screen items-center">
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
          <h1 className="text-2xl font-bold">Welcome to Kanban!</h1>
          <p className="text-text-muted font-medium">
            Log in to start creating and managing your tasks.
          </p>
        </div>
        <form
          action={handleLogin}
          onClick={() => setError(null)}
          className="flex flex-col gap-4"
        >
          {error?.form && <ErrorMessage message={error.form} />}
          <Input
            id="email"
            name="email"
            type="email"
            value={form.email}
            placeholder="Enter your email"
            label="Email"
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
              type={isHidden ? "password" : "text"}
              value={form.password}
              placeholder="Enter your password"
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
              onClick={() => setIsHidden(!isHidden)}
              icon={isHidden ? ICON.showSidebar : ICON.hideSidebar}
            />
          </div>
          <p>
            Don&apos;t have an account yet?
            <Link className="text-brand font-medium underline" href={"/signup"}>
              {" "}
              Create one now.
            </Link>
          </p>
          <div className="flex justify-center">
            <FormSubmit text="Logging in...">
              {error?.form ? "Try again" : "LogInto your account"}
            </FormSubmit>
          </div>
        </form>
      </div>
    </main>
  );
}

export default LoginForm;
