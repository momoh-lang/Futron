import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowUpRight, Command, Eye, EyeOff, LockKeyhole, Mail, UserRound, X } from "lucide-react";
import { useAuth } from "./AuthProvider";
import {
  requestPasswordReset,
  signInWithEmail,
  signInWithProvider,
  signUpWithEmail,
} from "./auth.service";

type Language = "ar" | "en";
type Mode = "signin" | "signup" | "reset";
type Props = { language: Language; onClose: () => void };

const messages = {
  ar: {
    brand: "مساحتك تبدأ من هنا", signin: "تسجيل الدخول", signup: "إنشاء حساب",
    reset: "استعادة كلمة المرور", name: "الاسم", email: "البريد الإلكتروني",
    password: "كلمة المرور", submitIn: "دخول آمن", submitUp: "إنشاء حسابي",
    submitReset: "إرسال رابط الاستعادة", google: "المتابعة باستخدام Google",
    apple: "المتابعة باستخدام Apple", or: "أو بالبريد الإلكتروني",
    noAccount: "ليس لديك حساب؟", hasAccount: "لديك حساب بالفعل؟",
    forgot: "نسيت كلمة المرور؟", back: "العودة للموقع",
    configured: "خدمة الحسابات غير مكتملة الإعداد. أضف متغيرات Supabase في بيئة النشر أولاً.",
    checkEmail: "تم إرسال رسالة إلى بريدك إذا كان الحساب قابلاً للاستعادة. افحص صندوق الوارد.",
    verify: "تم إنشاء الحساب. افحص بريدك لتأكيده قبل تسجيل الدخول.",
    success: "تم تسجيل الدخول بنجاح.", signed: "أنت مسجل الدخول بالفعل.",
    signout: "تسجيل الخروج", providerNote: "يتطلب تفعيل مزود تسجيل الدخول من إعدادات Supabase.",
    genericError: "تعذر إكمال الطلب. راجع البيانات وحاول مرة أخرى.",
    passwordHint: "استخدم 8 أحرف على الأقل.", close: "إغلاق",
  },
  en: {
    brand: "Your workspace starts here", signin: "Sign in", signup: "Create account",
    reset: "Reset password", name: "Name", email: "Email address",
    password: "Password", submitIn: "Sign in securely", submitUp: "Create my account",
    submitReset: "Send reset link", google: "Continue with Google",
    apple: "Continue with Apple", or: "Or continue with email",
    noAccount: "New to FUTRON?", hasAccount: "Already have an account?",
    forgot: "Forgot password?", back: "Back to website",
    configured: "Account services are not configured. Add Supabase environment variables first.",
    checkEmail: "If the account can be recovered, a message has been sent. Check your inbox.",
    verify: "Account created. Check your email to confirm it before signing in.",
    success: "Signed in successfully.", signed: "You are already signed in.",
    signout: "Sign out", providerNote: "Enable this provider in your Supabase settings first.",
    genericError: "The request could not be completed. Check your details and try again.",
    passwordHint: "Use at least 8 characters.", close: "Close",
  },
};

export default function LoginPage({ language, onClose }: Props) {
  const t = messages[language];
  const rtl = language === "ar";
  const { user, configured, signOut } = useAuth();
  const [mode, setMode] = useState<Mode>("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const changeMode = (nextMode: Mode) => {
    setMode(nextMode);
    setMessage("");
    setError("");
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    if (!configured) {
      setError(t.configured);
      return;
    }
    setBusy(true);
    try {
      if (mode === "signup") {
        const result = await signUpWithEmail(email.trim(), password, name.trim());
        setMessage(result.session ? t.success : t.verify);
        if (result.session) onClose();
      } else if (mode === "reset") {
        await requestPasswordReset(email.trim());
        setMessage(t.checkEmail);
      } else {
        await signInWithEmail(email.trim(), password);
        setMessage(t.success);
        onClose();
      }
    } catch {
      setError(t.genericError);
    } finally {
      setBusy(false);
    }
  }

  async function handleProvider(provider: "google" | "apple") {
    setError("");
    if (!configured) {
      setError(t.configured);
      return;
    }
    setBusy(true);
    try {
      await signInWithProvider(provider);
    } catch {
      setError(t.providerNote);
      setBusy(false);
    }
  }

  async function handleSignOut() {
    setError("");
    setBusy(true);
    try {
      await signOut();
      onClose();
    } catch {
      setError(t.genericError);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-overlay" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="auth-card" role="dialog" aria-modal="true" aria-labelledby="auth-title" dir={rtl ? "rtl" : "ltr"}>
        <button className="auth-close" type="button" onClick={onClose} aria-label={t.close}><X size={19}/></button>
        <div className="auth-brand"><span className="brand-mark"><Command size={21}/></span><b>FUTRON<span>.</span></b></div>
        <div className="auth-heading">
          <span className="auth-kicker">THE FUTURE. ALL IN ONE.</span>
          <h2 id="auth-title">{user ? t.signed : mode === "signin" ? t.signin : mode === "signup" ? t.signup : t.reset}</h2>
          <p>{t.brand}</p>
        </div>

        {user ? (
          <div className="auth-signed">
            <div className="auth-user-icon"><UserRound size={22}/></div>
            <strong>{user.email}</strong>
            <p>{t.signed}</p>
            <button className="auth-submit" type="button" disabled={busy} onClick={() => void handleSignOut()}>{t.signout}<ArrowUpRight size={17}/></button>
          </div>
        ) : (
          <>
            <div className="auth-providers">
              <button type="button" disabled={busy} onClick={() => void handleProvider("google")}>G <span>{t.google}</span></button>
              <button type="button" disabled={busy} onClick={() => void handleProvider("apple")}>● <span>{t.apple}</span></button>
            </div>
            <div className="auth-divider"><span/>{t.or}<span/></div>
            <form className="auth-form" onSubmit={(event) => void handleSubmit(event)}>
              {mode === "signup" && (
                <label><span>{t.name}</span><div className="auth-input-wrap"><UserRound size={17}/><input autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} required maxLength={80}/></div></label>
              )}
              <label><span>{t.email}</span><div className="auth-input-wrap"><Mail size={17}/><input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required maxLength={254}/></div></label>
              {mode !== "reset" && (
                <label><span>{t.password}</span><div className="auth-input-wrap"><LockKeyhole size={17}/><input type={showPassword ? "text" : "password"} autoComplete={mode === "signup" ? "new-password" : "current-password"} value={password} onChange={(event) => setPassword(event.target.value)} required minLength={8}/><button className="auth-reveal" type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff size={16}/> : <Eye size={16}/>}</button></div><small>{t.passwordHint}</small></label>
              )}
              {mode === "signin" && <button className="auth-text-button auth-forgot" type="button" onClick={() => changeMode("reset")}>{t.forgot}</button>}
              {message && <p className="auth-message" role="status">{message}</p>}
              {error && <p className="auth-error" role="alert">{error}</p>}
              <button className="auth-submit" type="submit" disabled={busy}>{busy ? "…" : mode === "signin" ? t.submitIn : mode === "signup" ? t.submitUp : t.submitReset}<ArrowUpRight size={17}/></button>
            </form>
            <div className="auth-switch">
              {mode === "reset" ? <button type="button" onClick={() => changeMode("signin")}><ArrowLeft size={15}/>{t.signin}</button> : (
                <>
                  <span>{mode === "signin" ? t.noAccount : t.hasAccount}</span>
                  <button type="button" onClick={() => changeMode(mode === "signin" ? "signup" : "signin")}>{mode === "signin" ? t.signup : t.signin}</button>
                </>
              )}
            </div>
          </>
        )}
        {error && user && <p className="auth-error" role="alert">{error}</p>}
        <button className="auth-back" type="button" onClick={onClose}>{t.back}</button>
      </section>
    </div>
  );
}
