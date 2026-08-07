import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import {
  useRegisterUserMutation,
  useLoginUserMutation,
} from "@/features/api/authApi";

import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  // =========================
  // State
  // =========================

  const [signupInput, setSignupInput] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loginInput, setLoginInput] = useState({
    email: "",
    password: "",
  });

  // =========================
  // RTK Query Hooks
  // =========================

  const [
    registerUser,
    {
      data: registerData,
      error: registerError,
      isLoading: registerIsLoading,
      isSuccess: registerIsSuccess,
    },
  ] = useRegisterUserMutation();

  const [
    loginUser,
    {
      data: loginData,
      error: loginError,
      isLoading: loginIsLoading,
      isSuccess: loginIsSuccess,
    },
  ] = useLoginUserMutation();

  // =========================
  // Helper Functions
  // =========================

  const clearSignupForm = () => {
    setSignupInput({
      name: "",
      email: "",
      password: "",
    });
  };

  const clearLoginForm = () => {
    setLoginInput({
      email: "",
      password: "",
    });
  };

  const changeInputHandler = (e, type) => {
    const { name, value } = e.target;

    if (type === "signup") {
      setSignupInput((prev) => ({
        ...prev,
        [name]: value,
      }));
    } else {
      setLoginInput((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  // =========================
  // Register / Login
  // =========================

  const handleRegistration = async (type) => {
    try {
      if (type === "signup") {
        await registerUser(signupInput).unwrap();
      } else {
        await loginUser(loginInput).unwrap();
      }
    } catch (error) {
      console.error(error);
    }
  };

  // =========================
  // Signup Success
  // =========================

  useEffect(() => {
    if (registerIsSuccess && registerData) {
      toast.success(registerData.message || "Signup successful.", {
        duration: 2000,
      });

      clearSignupForm();
    }
  }, [registerIsSuccess, registerData]);

  // =========================
  // Signup Error
  // =========================

  useEffect(() => {
    if (registerError) {
      toast.error(registerError?.data?.message || "Signup failed.", {
        duration: 2000,
      });
    }
  }, [registerError]);

  // =========================
  // Login Success
  // =========================

  useEffect(() => {
    if (loginIsSuccess && loginData) {
      toast.success(loginData.message || "Login successful.", {
        duration: 2000,
      });

      clearLoginForm();

      navigate("/");
    }
  }, [loginIsSuccess, loginData, navigate]);

  // =========================
  // Login Error
  // =========================

  useEffect(() => {
    if (loginError) {
      toast.error(loginError?.data?.message || "Login failed.", {
        duration: 2000,
      });
    }
  }, [loginError]);

  return (
    <Tabs defaultValue="signup" className="w-[400px] mx-auto mt-20">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="signup">Signup</TabsTrigger>
        <TabsTrigger value="login">Login</TabsTrigger>
      </TabsList>

      {/* ================= Signup ================= */}

      <TabsContent value="signup">
        <Card>
          <CardHeader>
            <CardTitle>Signup</CardTitle>
            <CardDescription>
              Create a new account and click Signup when you're done.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <div>
              <Label>Name</Label>
              <Input
                type="text"
                name="name"
                value={signupInput.name}
                onChange={(e) => changeInputHandler(e, "signup")}
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <Label>Email</Label>
              <Input
                type="email"
                name="email"
                value={signupInput.email}
                onChange={(e) => changeInputHandler(e, "signup")}
                placeholder="example@gmail.com"
              />
            </div>

            <div>
              <Label>Password</Label>
              <Input
                type="password"
                name="password"
                value={signupInput.password}
                onChange={(e) => changeInputHandler(e, "signup")}
                placeholder="********"
              />
            </div>
          </CardContent>

          <CardContent>
            <Button
              className="w-full"
              disabled={registerIsLoading}
              onClick={() => handleRegistration("signup")}
            >
              {registerIsLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Please wait...
                </>
              ) : (
                "Signup"
              )}
            </Button>
          </CardContent>
        </Card>
      </TabsContent>

      {/* ================= Login ================= */}

      <TabsContent value="login">
        <Card>
          <CardHeader>
            <CardTitle>Login</CardTitle>
            <CardDescription>
              Login with your registered account.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <div>
              <Label>Email</Label>
              <Input
                type="email"
                name="email"
                value={loginInput.email}
                onChange={(e) => changeInputHandler(e, "login")}
                placeholder="example@gmail.com"
              />
            </div>

            <div>
              <Label>Password</Label>
              <Input
                type="password"
                name="password"
                value={loginInput.password}
                onChange={(e) => changeInputHandler(e, "login")}
                placeholder="********"
              />
            </div>
          </CardContent>

          <CardContent>
            <Button
              className="w-full"
              disabled={loginIsLoading}
              onClick={() => handleRegistration("login")}
            >
              {loginIsLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Please wait...
                </>
              ) : (
                "Login"
              )}
            </Button>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
};

export default Login;