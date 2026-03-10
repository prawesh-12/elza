import { Eye, EyeOff, LockKeyhole, Mail, User } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import AuthShell from "../components/auth/AuthShell";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { ROUTES } from "../constants/routes";
import { STORAGE_KEYS } from "../constants/storageKeys";
import { useAuth } from "../hooks/useAuth";
import { readStorage } from "../utils/storage";
import { validateRegister } from "../utils/validators";

export default function RegisterPage() {
  const navigate = useNavigate();
  const { isAuthenticated, register } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate(ROUTES.dashboard, { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const users = readStorage(STORAGE_KEYS.users, []);
    const nextErrors = validateRegister(values, users);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    register(values.name, values.email, values.password);
    toast.success("Account created. Please sign in.");
    navigate(ROUTES.login, { replace: true });
  };

  return (
    <AuthShell
      title="Create Account"
      subtitle="Register to unlock saved carts, curated collections, and a timed private session."
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <Input
          label="Full Name"
          icon={User}
          placeholder="Your name"
          value={values.name}
          error={errors.name}
          onChange={(event) => setValues({ ...values, name: event.target.value })}
        />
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
            placeholder="At least 8 characters"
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
        <div className="relative">
          <Input
            label="Confirm Password"
            icon={LockKeyhole}
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm password"
            value={values.confirmPassword}
            error={errors.confirmPassword}
            onChange={(event) =>
              setValues({ ...values, confirmPassword: event.target.value })
            }
          />
          <button
            type="button"
            className="absolute right-4 top-[2.95rem] text-[#888888] dark:text-[#888888]"
            onClick={() => setShowConfirmPassword((current) => !current)}
          >
            {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        <Button type="submit" className="w-full" size="lg" loading={isSubmitting}>
          Create Account
        </Button>
      </form>
      <p className="mt-6 text-sm text-[#6B6B6B] dark:text-[#CCCCCC]">
        Already have an account?{" "}
        <Link className="font-medium uppercase tracking-[0.22em] text-black underline underline-offset-4 dark:text-white" to={ROUTES.login}>
          Login
        </Link>
      </p>
    </AuthShell>
  );
}
