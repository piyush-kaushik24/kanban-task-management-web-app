
import SignUpForm from "@/components/forms/SignupForm";
import { getCurrentUser } from "@/lib/auth";
import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Sign up - Kanban App",
  description: "Sign up to your started",
};

async function SignUp() {
  const user = await getCurrentUser();
  if (user) {
    redirect("/dashboard");
  }
  return <SignUpForm />;
}

export default SignUp;
