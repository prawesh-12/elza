import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import AuthShell from "../components/auth/AuthShell";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { ROUTES } from "../constants/routes";
import { useAuth } from "../hooks/useAuth";
import { validateLogin } from "../utils/validators";

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const from = location.state?.from || ROUTES.dashboard;

  useEffect(() => {
    if (isAuthenticated) {
      navigate(ROUTES.dashboard, { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validateLogin(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    const result = login(values.email, values.password);

    if (!result.ok) {
      toast.error("Invalid email or password. Please try again.");
      setIsSubmitting(false);
      return;
    }

    toast.success("Welcome back.");
    navigate(from, { replace: true });
  };

  return (
    <AuthShell
      title="Login"
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <Input
          label="Email"
          icon={Mail}
          type="email"
          placeholder="you@example.com"
          value={values.email}
          error={errors.email}
          onChange={(event) => setValues({ ...values, email: event.target.value })}
        />
        <div className="relative">
          <Input
            label="Password"
            icon={LockKeyhole}
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={values.password}
            error={errors.password}
            onChange={(event) => setValues({ ...values, password: event.target.value })}
          />
          <button
            type="button"
            className="absolute right-4 top-[2.95rem] text-[#888888] dark:text-[#888888]"
            onClick={() => setShowPassword((current) => !current)}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        <Button type="submit" className="w-full" size="lg" loading={isSubmitting}>
          Sign In
        </Button>
      </form>
      <p className="mt-6 text-sm text-[#6B6B6B] dark:text-[#CCCCCC]">
        Don&apos;t have an account?{" "}
        <Link className="font-medium uppercase tracking-[0.22em] text-black underline underline-offset-4 dark:text-white" to={ROUTES.register}>
          Register
        </Link>
      </p>
    </AuthShell>
  );
}
