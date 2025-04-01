import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import {
  Brain,
  Mail,
  Lock,
  User,
  ArrowRight,
  Github as GithubIcon,
  LucideIcon,
} from "lucide-react";

// Custom icon components for social logins
const Google = (props: React.ComponentProps<LucideIcon>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M17.2 8.4 12 13.6 6.8 8.4" />
  </svg>
);

const Apple = (props: React.ComponentProps<LucideIcon>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z" />
    <path d="M10 2c1 .5 2 2 2 5" />
  </svg>
);

interface AuthPageProps {
  onLogin: () => void;
  onGuestLogin: () => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLogin, onGuestLogin }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate login process
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1500);
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate signup process
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1500);
  };

  const handleSocialLogin = (provider: string) => {
    setIsLoading(true);

    // Simulate social login process
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1500);
  };

  return (
    <motion.div
      className="min-h-screen flex items-center justify-center bg-slate-900 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="w-full max-w-md bg-slate-900/80 backdrop-blur-md border border-purple-500/30 rounded-xl overflow-hidden shadow-[0_0_15px_rgba(149,76,233,0.25)]">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-2">
            <div className="relative">
              <div className="absolute -inset-1 rounded-full bg-purple-500/20 blur-md" />
              <div className="relative bg-slate-800 p-2 rounded-full border border-purple-500/30">
                <Brain className="w-8 h-8 text-purple-400" />
              </div>
            </div>
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-500">
            MindScribe
          </CardTitle>
          <CardDescription className="text-slate-400">
            Connect to your neural interface
          </CardDescription>
        </CardHeader>

        <CardContent className="p-6">
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6 bg-slate-800/50 border border-slate-700/50 rounded-lg overflow-hidden">
              <TabsTrigger
                value="login"
                className="data-[state=active]:bg-purple-900/50 data-[state=active]:text-purple-300 py-3"
              >
                Login
              </TabsTrigger>
              <TabsTrigger
                value="signup"
                className="data-[state=active]:bg-purple-900/50 data-[state=active]:text-purple-300 py-3"
              >
                Sign Up
              </TabsTrigger>
            </TabsList>

            <TabsContent value="login" className="mt-0">
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-slate-300">
                    Email
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <Input
                      id="email"
                      placeholder="neural@example.com"
                      type="email"
                      className="pl-10 bg-slate-800/50 border-slate-700 text-slate-300 focus:border-purple-500 focus:ring-purple-500/20"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="text-slate-300">
                      Password
                    </Label>
                    <Button
                      variant="link"
                      className="px-0 text-xs text-purple-400 hover:text-purple-300"
                    >
                      Forgot password?
                    </Button>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <Input
                      id="password"
                      placeholder="••••••••"
                      type="password"
                      className="pl-10 bg-slate-800/50 border-slate-700 text-slate-300 focus:border-purple-500 focus:ring-purple-500/20"
                      required
                    />
                  </div>
                </div>
                <Button
                  type="submit"
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white shadow-[0_0_10px_rgba(149,76,233,0.5)]"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center">
                      <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin mr-2" />
                      Connecting...
                    </div>
                  ) : (
                    <div className="flex items-center">
                      Login <ArrowRight className="ml-2 h-4 w-4" />
                    </div>
                  )}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="signup" className="mt-0">
              <form onSubmit={handleSignup} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-slate-300">
                    Name
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <Input
                      id="name"
                      placeholder="John Doe"
                      className="pl-10 bg-slate-800/50 border-slate-700 text-slate-300 focus:border-purple-500 focus:ring-purple-500/20"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-email" className="text-slate-300">
                    Email
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <Input
                      id="signup-email"
                      placeholder="neural@example.com"
                      type="email"
                      className="pl-10 bg-slate-800/50 border-slate-700 text-slate-300 focus:border-purple-500 focus:ring-purple-500/20"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-password" className="text-slate-300">
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <Input
                      id="signup-password"
                      placeholder="••••••••"
                      type="password"
                      className="pl-10 bg-slate-800/50 border-slate-700 text-slate-300 focus:border-purple-500 focus:ring-purple-500/20"
                      required
                    />
                  </div>
                </div>
                <Button
                  type="submit"
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white shadow-[0_0_10px_rgba(149,76,233,0.5)]"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center">
                      <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin mr-2" />
                      Creating account...
                    </div>
                  ) : (
                    <div className="flex items-center">
                      Sign Up <ArrowRight className="ml-2 h-4 w-4" />
                    </div>
                  )}
                </Button>
              </form>
            </TabsContent>
          </Tabs>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-700/50"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-2 bg-slate-900 text-slate-400">
                Or continue with
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <Button
              variant="outline"
              className="border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-slate-300"
              onClick={() => handleSocialLogin("google")}
              disabled={isLoading}
            >
              <Google className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              className="border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-slate-300"
              onClick={() => handleSocialLogin("apple")}
              disabled={isLoading}
            >
              <Apple className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              className="border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-slate-300"
              onClick={() => handleSocialLogin("github")}
              disabled={isLoading}
            >
              <GithubIcon className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>

        <CardFooter className="px-6 pb-6 pt-0">
          <Button
            variant="ghost"
            className="w-full text-slate-400 hover:bg-slate-800 hover:text-slate-300"
            onClick={onGuestLogin}
            disabled={isLoading}
          >
            Continue as Guest
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default AuthPage;
