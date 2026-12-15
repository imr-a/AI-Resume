import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Sparkles,
  Users,
  Video,
} from "lucide-react";
import { userLogin } from "../features/auth/authActions";
import Spinner from "../shared/components/Spinner";
import styles from "../styles/Login.module.css";

const HIGHLIGHTS = [
  {
    icon: Sparkles,
    title: "AI-Powered Shortlisting",
    description: "Match top candidates to open roles in seconds.",
  },
  {
    icon: Video,
    title: "Integrated Virtual Interviews",
    description: "Host seamless live interviews directly in-platform.",
  },
  {
    icon: Users,
    title: "Professional Network",
    description: "Connect, message, and collaborate with talent.",
  },
];

const LoginScreen = () => {
  const { loading, userInfo, error } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (userInfo) {
      navigate("/");
    }
  }, [navigate, userInfo]);

  const submitForm = (data) => {
    dispatch(userLogin(data));
  };

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.authCard}>
        <aside className={styles.brandPanel} aria-label="Platform highlights">
          <div className={styles.brandTop}>
            <div className={styles.brandBadge}>
              <img
                src="/small-logo-no-background.png"
                alt="Recruitify"
                className={styles.brandLogo}
              />
              <span className={styles.brandName}>Recruitify</span>
            </div>

            <h2 className={styles.brandHeadline}>
              Hire smarter.
              <br />
              Connect faster.
            </h2>
            <p className={styles.brandSubtitle}>
              Your unified workspace for intelligent candidate screening, live
              interviews, and team hiring workflows.
            </p>
          </div>

          <ul className={styles.featureList}>
            {HIGHLIGHTS.map(({ icon: Icon, title, description }) => (
              <li key={title} className={styles.featureItem}>
                <div className={styles.featureIconWrap} aria-hidden="true">
                  <Icon size={18} strokeWidth={2} />
                </div>
                <div>
                  <div className={styles.featureTitle}>{title}</div>
                  <div className={styles.featureDesc}>{description}</div>
                </div>
              </li>
            ))}
          </ul>
        </aside>

        <section className={styles.formPanel}>
          <div className={styles.formHeader}>
            <h1 className={styles.heading}>Welcome back</h1>
            <p className={styles.subheading}>
              Enter your credentials to access your account.
            </p>
          </div>

          {error && (
            <div className={styles.errorBanner} role="alert">
              <AlertCircle size={18} className={styles.errorIcon} />
              <span>{error}</span>
            </div>
          )}

          <form
            onSubmit={handleSubmit(submitForm)}
            className={styles.loginForm}
            noValidate
          >
            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.formLabel}>
                Email address
              </label>
              <div
                className={`${styles.inputWrapper} ${
                  errors.email ? styles.inputError : ""
                }`}
              >
                <Mail size={18} className={styles.inputIcon} aria-hidden="true" />
                <input
                  type="email"
                  id="email"
                  autoComplete="email"
                  placeholder="name@company.com"
                  className={styles.formInput}
                  {...register("email", {
                    required: "Email address is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Please enter a valid email address",
                    },
                  })}
                />
              </div>
              {errors.email && (
                <span className={styles.fieldError}>{errors.email.message}</span>
              )}
            </div>

            <div className={styles.formGroup}>
              <div className={styles.labelRow}>
                <label htmlFor="password" className={styles.formLabel}>
                  Password
                </label>
                <Link to="/forgotpassword" className={styles.forgotPassword}>
                  Forgot password?
                </Link>
              </div>
              <div
                className={`${styles.inputWrapper} ${
                  errors.password ? styles.inputError : ""
                }`}
              >
                <Lock size={18} className={styles.inputIcon} aria-hidden="true" />
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  className={styles.formInput}
                  {...register("password", {
                    required: "Password is required",
                  })}
                />
                <button
                  type="button"
                  className={styles.passwordToggle}
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <span className={styles.fieldError}>
                  {errors.password.message}
                </span>
              )}
            </div>

            <button
              type="submit"
              className={styles.loginButton}
              disabled={loading}
            >
              {loading ? (
                <Spinner />
              ) : (
                <>
                  <span>Sign in</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </>
              )}
            </button>
          </form>

          <div className={styles.formFooter}>
            <span>Don&apos;t have an account?</span>{" "}
            <Link to="/register" className={styles.signupLink}>
              Create an account
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default LoginScreen;
