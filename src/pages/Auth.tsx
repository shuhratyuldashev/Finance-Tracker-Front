import React, { useEffect, useState } from 'react';
import { Github, Loader2, Mail } from 'lucide-react'; // Assuming lucide-react is installed
import { authHandler } from '../api/auth';

const Auth: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) window.location.href = "/";
  }, []);


  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 antialiased selection:bg-zinc-200 dark:selection:bg-zinc-800">
      
      <div className="w-full max-w-[400px] px-6">
        <div className="flex flex-col mt-20 space-y-2 text-center mb-8">
          <h1 className="text-2xl font-semibold tracking-tight">
            {isLogin ? "Welcome back" : "Create an account"}
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Enter your credentials to continue to the dashboard
          </p>
        </div>

        <div className="grid gap-6">
          <form onSubmit={(e) => authHandler(e, { setIsLoading, isLogin, userName, password })}>
            <div className="grid gap-4">
              <div className="grid gap-1">
                <label className="text-sm font-medium px-1 mb-1" htmlFor="username">
                  Username
                </label>
                <input
                  id="username"
                  placeholder="name@example.com"
                  type="text"
                  autoCapitalize="none"
                  autoComplete="username"
                  autoCorrect="off"
                  disabled={isLoading}
                  className="flex h-10 w-full rounded-md border border-zinc-200 dark:border-zinc-800 bg-transparent px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-300 disabled:cursor-not-allowed disabled:opacity-50 transition-all"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                />
              </div>

              <div className="grid gap-1">
                <label className="text-sm font-medium px-1 mb-1" htmlFor="password">
                  Password
                </label>
                <input
                  id="password"
                  placeholder="••••••••"
                  type="password"
                  autoComplete={isLogin ? "current-password" : "new-password"}
                  disabled={isLoading}
                  className="flex h-10 w-full rounded-md border border-zinc-200 dark:border-zinc-800 bg-transparent px-3 py-2 text-sm ring-offset-white placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-300 disabled:cursor-not-allowed disabled:opacity-50 transition-all"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button
                disabled={isLoading}
                className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 disabled:pointer-events-none disabled:opacity-50 bg-zinc-900 text-zinc-50 hover:bg-zinc-900/90 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-50/90 h-10 px-4 py-2 mt-2"
              >
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isLogin ? "Sign In" : "Register Account"}
              </button>
            </div>
          </form>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-zinc-200 dark:border-zinc-800" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white dark:bg-zinc-950 px-2 text-zinc-500">
                Or continue with
              </span>
            </div>
          </div>

          {/* Social Auth (UX Best Practice) */}
          <div className="grid grid-cols-2 gap-4">
            <button className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-transparent hover:bg-zinc-100 dark:hover:bg-zinc-800 h-10 px-4 py-2">
              <Github className="mr-2 h-4 w-4" />
              Github
            </button>
            <button className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-transparent hover:bg-zinc-100 dark:hover:bg-zinc-800 h-10 px-4 py-2">
              <Mail className="mr-2 h-4 w-4" />
              Google
            </button>
          </div>
        </div>

        {/* Footer Toggle */}
        <p className="mt-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
          {isLogin ? "New here?" : "Already have an account?"}{" "}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="font-medium text-zinc-950 dark:text-white underline underline-offset-4 hover:text-zinc-800 dark:hover:text-zinc-300 transition-colors"
          >
            {isLogin ? "Create an account" : "Sign in to existing"}
          </button>
        </p>
      </div>

    </div>
  );
};

export default Auth;