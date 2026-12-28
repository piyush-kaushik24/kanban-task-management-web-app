
import LoginForm from "@/components/forms/LoginForm";
import { getCurrentUser } from "@/lib/auth";
import { Metadata } from "next";
import { redirect } from "next/navigation";
export const metadata: Metadata = {
  title: "Login - Kanban App",
  description: "Login to your account",
};
async function Login() {
  const user = await getCurrentUser();
  if (user) {
    redirect("/dashboard");
  }
  return <LoginForm />;
}

export default Login;
