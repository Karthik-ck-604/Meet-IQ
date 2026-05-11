import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Brain, Eye, EyeOff, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import authService from "../services/authService";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const getStrength = () => {
    const { password } = formData;
    if (!password) return 0;
    let s = 0;
    if (password.length > 8) s++;
    if (/[A-Z]/.test(password)) s++;
    if (/[0-9]/.test(password)) s++;
    if (/[^A-Za-z0-9]/.test(password)) s++;
    return s;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    if (formData.password !== formData.confirm_password) {
      setError("Passwords do not match.");
      setIsLoading(false);
      return;
    }

    try {
      await authService.register(formData);
      setSuccess(true);
      setTimeout(() => navigate("/login"), 3000);
    } catch (err) {
      console.error("Registration failed:", err);
      if (err.response?.data) {
        const firstError = Object.values(err.response.data)[0];
        setError(Array.isArray(firstError) ? firstError[0] : firstError);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const strength = getStrength();

  return (
    <div className="min-h-screen bg-background-primary flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-2xl bg-accent-purple/5 blur-[120px] rounded-full -z-10" />

      <div className="w-full max-w-[440px] bg-background-card border border-border-subtle rounded-3xl p-10 shadow-elevated">
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center gap-3 mb-8 group">
            <Brain className="w-8 h-8 text-accent-purple" />
            <span className="text-2xl font-heading font-bold">Meet IQ</span>
          </Link>
          <h1 className="text-2xl font-heading font-bold mb-2">Create Your Account</h1>
          <p className="text-text-muted text-sm">Join the next generation of meeting intelligence</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-error/10 border border-error/20 rounded-xl flex items-start gap-3 animate-fadeInUp">
            <AlertCircle className="w-5 h-5 text-error shrink-0 mt-0.5" />
            <p className="text-sm text-error font-medium">{error}</p>
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 bg-success/10 border border-success/20 rounded-xl flex items-start gap-3 animate-fadeInUp">
            <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-success font-bold">Account created successfully!</p>
              <p className="text-xs text-success/80">Redirecting to login...</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-text-secondary uppercase tracking-wider ml-1">Full Name</label>
            <input
              type="text"
              required
              value={formData.full_name}
              onChange={(e) => setFormData({...formData, full_name: e.target.value})}
              className="w-full bg-background-input border border-border-subtle rounded-xl px-4 py-3 text-sm focus:border-accent-purple focus:ring-4 focus:ring-accent-purple/10 outline-none transition-all"
              placeholder="User Name"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-text-secondary uppercase tracking-wider ml-1">Email Address</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full bg-background-input border border-border-subtle rounded-xl px-4 py-3 text-sm focus:border-accent-purple focus:ring-4 focus:ring-accent-purple/10 outline-none transition-all"
              placeholder="user@example.com"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-text-secondary uppercase tracking-wider ml-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full bg-background-input border border-border-subtle rounded-xl px-4 py-3 text-sm focus:border-accent-purple focus:ring-4 focus:ring-accent-purple/10 outline-none transition-all"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-white"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-text-secondary uppercase tracking-wider ml-1">Confirm Password</label>
            <input
              type={showPassword ? "text" : "password"}
              required
              value={formData.confirm_password || ""}
              onChange={(e) => setFormData({...formData, confirm_password: e.target.value})}
              className={`w-full bg-background-input border rounded-xl px-4 py-3 text-sm focus:ring-4 focus:ring-accent-purple/10 outline-none transition-all ${
                formData.confirm_password && formData.password !== formData.confirm_password ? "border-error focus:border-error" : "border-border-subtle focus:border-accent-purple"
              }`}
              placeholder="••••••••"
            />
            {formData.confirm_password && formData.password !== formData.confirm_password && (
              <p className="text-[10px] text-error mt-1 ml-1 font-bold">Passwords do not match</p>
            )}
            
            {/* Password Strength */}
            <div className="flex gap-1.5 mt-4 px-1">
              {[1, 2, 3, 4].map((i) => (
                <div 
                  key={i} 
                  className={`h-1 flex-1 rounded-full transition-colors ${
                    i <= strength 
                      ? strength <= 1 ? "bg-error" : strength <= 3 ? "bg-warning" : "bg-success"
                      : "bg-border-subtle"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-start gap-2 px-1">
            <input type="checkbox" id="tos" required className="mt-1 accent-accent-purple" />
            <label htmlFor="tos" className="text-[11px] text-text-secondary leading-normal">
              I agree to the <a href="#" className="text-accent-purple">Terms of Service</a> and <a href="#" className="text-accent-purple">Privacy Policy</a>
            </label>
          </div>

          <button
            type="submit"
            disabled={isLoading || success}
            className="btn-primary w-full py-4 flex items-center justify-center gap-2 text-sm"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Create Free Account"}
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-border-subtle text-center">
          <p className="text-sm text-text-secondary">
            Already have an account? <Link to="/login" className="text-accent-purple font-semibold hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
