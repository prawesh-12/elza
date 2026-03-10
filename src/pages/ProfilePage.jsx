import { Mail, User } from "lucide-react";
import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import PageWrapper from "../components/layout/PageWrapper";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import SectionHeader from "../components/ui/SectionHeader";
import { STORAGE_KEYS } from "../constants/storageKeys";
import { useAuth } from "../hooks/useAuth";
import { readStorage } from "../utils/storage";
import { formatDate } from "../utils/formatters";
import { validateProfile } from "../utils/validators";

export default function ProfilePage() {
  const { user, updateProfile, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [values, setValues] = useState({
    name: user?.name || "",
    email: user?.email || "",
    newPassword: "",
    confirmNewPassword: "",
  });
  const [errors, setErrors] = useState({});

  const memberSince = useMemo(() => {
    const users = readStorage(STORAGE_KEYS.users, []);
    const matchedUser = users.find((item) => item.id === user?.id);
    return matchedUser?.createdAt || user?.createdAt;
  }, [user]);

  const handleSave = (event) => {
    event.preventDefault();
    const users = readStorage(STORAGE_KEYS.users, []);
    const duplicate = users.some(
      (item) =>
        item.id !== user.id &&
        item.email.toLowerCase() === values.email.toLowerCase().trim()
    );

    const nextErrors = validateProfile(values);
    if (duplicate) {
      nextErrors.email = "Another account already uses this email.";
    }
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    updateProfile({
      name: values.name.trim(),
      email: values.email.trim(),
      password: values.newPassword.trim(),
    });
    toast.success("Profile updated!");
    setIsEditing(false);
    setValues((current) => ({ ...current, newPassword: "", confirmNewPassword: "" }));
  };

  const resetForm = () => {
    setValues({
      name: user?.name || "",
      email: user?.email || "",
      newPassword: "",
      confirmNewPassword: "",
    });
    setErrors({});
    setIsEditing(false);
  };

  return (
    <PageWrapper>
      <section className="section-shell">
        <div className="container-shell">
          <SectionHeader
            title="Profile"
          />
          <div className="mx-auto max-w-3xl panel p-8">
            {!isEditing ? (
              <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-5">
                  <Avatar name={user?.name} size="lg" />
                  <div>
                    <h2 className="font-serif text-3xl font-semibold">{user?.name}</h2>
                    <p className="mt-2 text-sm text-[#6B6B6B] dark:text-[#CCCCCC]">
                      {user?.email}
                    </p>
                    <p className="mt-2 text-sm text-[#6B6B6B] dark:text-[#CCCCCC]">
                      Member since {formatDate(memberSince)}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button variant="outline" onClick={() => setIsEditing(true)}>
                    Edit Profile
                  </Button>
                  <Button variant="outline" onClick={() => logout()}>
                    Logout
                  </Button>
                </div>
              </div>
            ) : (
              <form className="space-y-5" onSubmit={handleSave}>
                <Input
                  label="Name"
                  icon={User}
                  value={values.name}
                  error={errors.name}
                  onChange={(event) => setValues({ ...values, name: event.target.value })}
                />
                <Input
                  label="Email"
                  icon={Mail}
                  value={values.email}
                  error={errors.email}
                  onChange={(event) => setValues({ ...values, email: event.target.value })}
                />
                <Input
                  label="New Password"
                  type="password"
                  value={values.newPassword}
                  error={errors.newPassword}
                  onChange={(event) =>
                    setValues({ ...values, newPassword: event.target.value })
                  }
                />
                <Input
                  label="Confirm New Password"
                  type="password"
                  value={values.confirmNewPassword}
                  error={errors.confirmNewPassword}
                  onChange={(event) =>
                    setValues({ ...values, confirmNewPassword: event.target.value })
                  }
                />
                <div className="flex flex-wrap gap-3">
                  <Button type="submit">Save Changes</Button>
                  <Button variant="outline" onClick={resetForm}>
                    Cancel
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
