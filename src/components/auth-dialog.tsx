import { Eye, EyeOff, Lock, Mail, User } from "lucide-react";
import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Button } from "./ui/button";

interface AuthDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AuthDialog({ isOpen, onClose }: AuthDialogProps) {
  const [isSignUp, setIsSignUp] = useState(true);
  const [focusedInput, setFocusedInput] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    console.log(isSignUp ? "Sign Up" : "Sign In", formData);
  };

  const toggleMode = () => {
    setIsSignUp(!isSignUp);
    setFormData({ email: "", username: "", password: "", confirmPassword: "" });
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 items-center justify-center flex p-4">
      <div
        className="absolute inset-0 bg-white/10 backdrop-blur-md animate-in fade-in-0 duration-300"
        onClick={onClose}
      />

      <Card className="relative w-full max-w-md animate-in zoom-in-95 slide-in-from-bottom-4 duration-300 bg-gray-900/90 backdrop-blur-xl border border-gray-700/50 shadow-xl transition-transform">
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            {isSignUp ? "Create Account" : "Welcome Again"}
          </CardTitle>
          <CardDescription className="text-gray-400">
            {isSignUp
              ? "Sign up to get started with your account"
              : "Sing in to your account to continue"}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <div className="space-y-2 animate-in slide-in-from-right-2 duration-300">
                <Label
                  className="text-sm font-medium text-gray-300"
                  htmlFor="username"
                >
                  Username
                </Label>
                <div className="relative">
                  <User
                    className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 transition-all duration-200 ${
                      focusedInput === "username"
                        ? "text-blue-400 scale-110 animate-pulse"
                        : "text-gray-400"
                    }`}
                  />
                  <Input
                    id="username"
                    type="text"
                    placeholder="Enter your username"
                    onFocus={() => setFocusedInput("username")}
                    onBlur={() => setFocusedInput(null)}
                    className="pl-10 bg-gray-800/50 border-gray-600/50 text-gray-100 placeholder:text-gray-500 focus:border-blue-400/50 transition-all duration-200"
                    value={formData.username}
                    onChange={(e) =>
                      handleInputChange("username", e.target.value)
                    }
                    required={isSignUp}
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label
                htmlFor="email"
                className="text-sm font-medium text-gray-300"
              >
                Email
              </Label>
              <div className="relative">
                <Mail
                  className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 transition-all duration-200 ${
                    focusedInput === "email"
                      ? "text-blue-400 scale-110 animate-pulse"
                      : "text-gray-400"
                  }`}
                />
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  onFocus={() => setFocusedInput("email")}
                  onBlur={() => setFocusedInput(null)}
                  className="pl-10 bg-gray-800/50 border-gray-600/50 text-gray-100 placeholder:text-gray-500 focus:border-blue-400/50 transition-all duration-200"
                  required
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="password"
                className="text-sm font-medium text-gray-300"
              >
                Password
              </Label>
              <div className="relative">
                <Lock
                  className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 transition-all duration-200 ${
                    focusedInput === "password"
                      ? "text-blue-400 scale-110 animate-pulse"
                      : "text-gray-400"
                  }`}
                />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  onFocus={() => setFocusedInput("password")}
                  onBlur={() => setFocusedInput(null)}
                  className="pl-10 pr-10 bg-gray-800/50 border-gray-600/50 text-gray-100 placeholder:text-gray-500 focus:border-blue-400/50 transition-all duration-200"
                  required
                  value={formData.password}
                  onChange={(e) =>
                    handleInputChange("password", e.target.value)
                  }
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-200 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {isSignUp && (
              <div className="space-y-2 animate-in slide-in-from-right-2 duration-300">
                <Label
                  htmlFor="confirmPassword"
                  className="text-sm font-medium text-gray-300"
                >
                  Confirm Password
                </Label>
                <div className="relative">
                  <Lock
                    className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 transition-all duration-200 ${
                      focusedInput === "confirmPassword"
                        ? "text-blue-400 scale-110 animate-pulse"
                        : "text-gray-400"
                    }`}
                  />
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    onFocus={() => setFocusedInput("confirmPassword")}
                    onBlur={() => setFocusedInput(null)}
                    className="pl-10 pr-10 bg-gray-800/50 border-gray-600/50 text-gray-100 placeholder:text-gray-500 focus:border-blue-400/50 transition-all duration-200"
                    required={isSignUp}
                    value={formData.confirmPassword}
                    onChange={(e) =>
                      handleInputChange("confirmPassword", e.target.value)
                    }
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-200 transition-colors"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            )}

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] text-white"
            >
              {isSignUp ? "Create Account" : "Sign In"}
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-600/50" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-gray-900 px-2 text-gray-400">or</span>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={toggleMode}
            className="w-full bg-gray-800/30 border-gray-600/50 hover:bg-gray-700/50 transition-all duration-200 text-gray-300 hover:text-gray-100"
          >
            {isSignUp
              ? "Already have an account? Sign In"
              : "Don't have an account? Sign Up"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
