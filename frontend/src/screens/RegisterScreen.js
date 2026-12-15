import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  Upload,
  User,
  Zap,
} from "lucide-react";
import Spinner from "../shared/components/Spinner";
import { registerUser } from "../features/auth/authActions";
import styles from "../styles/register.module.css";

const ONBOARDING_POINTS = [
  {
    icon: Zap,
    title: "Create Your Profile in Minutes",
    description: "Showcase your skills, experience, and portfolio effortlessly.",
  },
  {
    icon: CheckCircle2,
    title: "Smart Job & Talent Matching",
    description: "Get matched to relevant opportunities using AI insights.",
  },
  {
    icon: ShieldCheck,
    title: "All-in-One Hiring Suite",
    description: "Direct messaging, group clusters, and live video interviews.",
  },
];

const MAX_IMAGE_DIMENSION = 512;
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

const compressAvatarImage = (file) =>
  new Promise((resolve) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      try {
        const scale = Math.min(
          1,
          MAX_IMAGE_DIMENSION / Math.max(img.width, img.height)
        );
        const targetWidth = Math.max(1, Math.round(img.width * scale));
        const targetHeight = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement("canvas");
        canvas.width = targetWidth;
        canvas.height = targetHeight;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          URL.revokeObjectURL(objectUrl);
          resolve(file);
          return;
        }

        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
        canvas.toBlob(
          (blob) => {
            URL.revokeObjectURL(objectUrl);
            if (!blob) {
              resolve(file);
              return;
            }
            const baseName = file.name.replace(/\.[^.]+$/, "") || "avatar";
            resolve(
              new File([blob], `${baseName}.jpg`, {
                type: "image/jpeg",
                lastModified: Date.now(),
              })
            );
          },
          "image/jpeg",
          0.82
        );
      } catch {
        URL.revokeObjectURL(objectUrl);
        resolve(file);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(file);
    };

    img.src = objectUrl;
  });

const RegisterScreen = () => {
  const [customError, setCustomError] = useState(null);
  const [singleFile, setSingleFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [fileError, setFileError] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { loading, userInfo, error } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const passwordValue = watch("password");

  useEffect(() => {
    if (userInfo) navigate("/user-profile");
  }, [navigate, userInfo]);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleFileChange = async (e) => {
    const rawFile = e.target.files?.[0];
    if (!rawFile) return;

    const processedFile = await compressAvatarImage(rawFile);
    if (processedFile.size > MAX_UPLOAD_BYTES) {
      setFileError(
        "Profile photo exceeds 4 MB even after compression. Please pick a smaller image."
      );
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setSingleFile(processedFile);
    setPreviewUrl(URL.createObjectURL(processedFile));
    setFileError(null);
  };

  const submitForm = (data) => {
    setCustomError(null);

    if (data.password !== data.confirmPassword) {
      setCustomError("Passwords do not match");
      return;
    }

    if (!singleFile) {
      setFileError("Please upload a profile photo");
      return;
    }

    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("email", data.email.toLowerCase());
    formData.append("password", data.password);
    formData.append("file", singleFile);

    const formDataObj = {};
    formData.forEach((value, key) => (formDataObj[key] = value));

    dispatch(registerUser(formDataObj));
  };

  const bannerError = customError || error;

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.authCard}>
        <aside className={styles.brandPanel} aria-label="Signup highlights">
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
              Launch your next
              <br />
              career milestone.
            </h2>
            <p className={styles.brandSubtitle}>
              Join professionals and hiring teams collaborating seamlessly on
              Recruitify.
            </p>
          </div>

          <ul className={styles.featureList}>
            {ONBOARDING_POINTS.map(({ icon: Icon, title, description }) => (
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
            <h1 className={styles.heading}>Create your account</h1>
            <p className={styles.subheading}>
              Get started with your Recruitify profile in under a minute.
            </p>
          </div>

          {bannerError && (
            <div className={styles.errorBanner} role="alert">
              <AlertCircle size={18} className={styles.errorIcon} />
              <span>{bannerError}</span>
            </div>
          )}

          <form
            onSubmit={handleSubmit(submitForm)}
            className={styles.registerForm}
            noValidate
          >
            <div className={styles.formGroup}>
              <label htmlFor="name" className={styles.formLabel}>
                Full Name
              </label>
              <div
                className={`${styles.inputWrapper} ${
                  errors.name ? styles.inputError : ""
                }`}
              >
                <User size={18} className={styles.inputIcon} aria-hidden="true" />
                <input
                  type="text"
                  id="name"
                  autoComplete="name"
                  placeholder="Alex Johnson"
                  className={styles.formInput}
                  {...register("name", {
                    required: "Full name is required",
                    minLength: { value: 4, message: "Use at least 4 characters" },
                    maxLength: { value: 30, message: "Use no more than 30 characters" },
                  })}
                />
              </div>
              {errors.name && (
                <span className={styles.fieldError}>{errors.name.message}</span>
              )}
            </div>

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
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Please enter a valid email address",
                    },
                  })}
                />
              </div>
              {errors.email && (
                <span className={styles.fieldError}>{errors.email.message}</span>
              )}
            </div>

            <div className={styles.passwordRow}>
              <div className={styles.formGroup}>
                <label htmlFor="password" className={styles.formLabel}>
                  Password
                </label>
                <div
                  className={`${styles.inputWrapper} ${
                    errors.password ? styles.inputError : ""
                  }`}
                >
                  <Lock
                    size={18}
                    className={styles.inputIcon}
                    aria-hidden="true"
                  />
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    autoComplete="new-password"
                    placeholder="Min. 8 characters"
                    className={styles.formInput}
                    {...register("password", {
                      required: "Password is required",
                      minLength: {
                        value: 8,
                        message: "At least 8 characters",
                      },
                    })}
                  />
                  <button
                    type="button"
                    className={styles.passwordToggle}
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password && (
                  <span className={styles.fieldError}>
                    {errors.password.message}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="confirmPassword" className={styles.formLabel}>
                  Confirm Password
                </label>
                <div
                  className={`${styles.inputWrapper} ${
                    errors.confirmPassword ? styles.inputError : ""
                  }`}
                >
                  <Lock
                    size={18}
                    className={styles.inputIcon}
                    aria-hidden="true"
                  />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    id="confirmPassword"
                    autoComplete="new-password"
                    placeholder="Re-enter password"
                    className={styles.formInput}
                    {...register("confirmPassword", {
                      required: "Please confirm password",
                      validate: (value) =>
                        value === passwordValue || "Passwords do not match",
                    })}
                  />
                  <button
                    type="button"
                    className={styles.passwordToggle}
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={16} />
                    ) : (
                      <Eye size={16} />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <span className={styles.fieldError}>
                    {errors.confirmPassword.message}
                  </span>
                )}
              </div>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="fileupload" className={styles.formLabel}>
                Profile Photo
              </label>
              <label
                htmlFor="fileupload"
                className={`${styles.uploadZone} ${
                  fileError ? styles.inputError : ""
                }`}
              >
                <div className={styles.uploadPreview}>
                  {previewUrl ? (
                    <img
                      src={previewUrl}
                      alt="Profile preview"
                      className={styles.avatarImg}
                    />
                  ) : (
                    <Upload size={18} className={styles.uploadIcon} />
                  )}
                </div>
                <div className={styles.uploadMeta}>
                  <span className={styles.uploadTitle}>
                    {singleFile ? singleFile.name : "Upload a profile photo"}
                  </span>
                  <span className={styles.uploadHint}>
                    {singleFile
                      ? "Click to replace image"
                      : "PNG, JPG or WEBP (recommended square)"}
                  </span>
                </div>
                <span className={styles.uploadAction}>
                  {singleFile ? "Change" : "Browse"}
                </span>
                <input
                  id="fileupload"
                  type="file"
                  className={styles.hiddenFileInput}
                  onChange={handleFileChange}
                  accept="image/*"
                />
              </label>
              {fileError && (
                <span className={styles.fieldError}>{fileError}</span>
              )}
            </div>

            <button
              type="submit"
              className={styles.registerButton}
              disabled={loading}
            >
              {loading ? (
                <Spinner />
              ) : (
                <>
                  <span>Create account</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </>
              )}
            </button>
          </form>

          <div className={styles.formFooter}>
            <span>Already have an account?</span>{" "}
            <Link to="/login" className={styles.loginLink}>
              Sign in
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default RegisterScreen;
