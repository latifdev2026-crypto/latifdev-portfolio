
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { useAuth } from "../../context/AuthContext";
import AuthLayout from "../authLayout/AuthLayout";
import Input from "../UI/Input/Input";
import Button from "../UI/Button/Button";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Return to the originally requested page after login.
  const from = location.state?.from?.pathname || "/admin";

  const changeHandler = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const submitHandler = async (event) => {
    event.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      await login(formData.email.trim(), formData.password);

      toast.success("Login successful!");

      navigate(from, { replace: true });
    } catch (error) {
      console.error("Login error:", error);

      toast.error(
        error.response?.data?.message || "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Admin Login"
      subTitle="Sign in to access your dashboard"
    >
      <form
        className="space-y-5"
        onSubmit={submitHandler}
      >
        <Input
          label="Email"
          type="email"
          id="email"
          name="email"
          required
          value={formData.email}
          onChange={changeHandler}
          placeholder="Enter your email"
        />

        <Input
          label="Password"
          type="password"
          id="password"
          name="password"
          required
          value={formData.password}
          onChange={changeHandler}
          placeholder="Enter your password"
        />

        <Button
          type="submit"
          loading={loading}
        >
          Sign In
        </Button>
      </form>
    </AuthLayout>
  );
};

export default Login;
