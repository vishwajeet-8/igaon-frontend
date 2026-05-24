import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

export function AuthCard({ method, fields }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  async function handleSubmit() {
    try {
      let response =
        method === "signup"
          ? await axios.post(
              `${import.meta.env.VITE_IGAON_SERVER_URL}/api/auth/${method}`,
              {
                name: formData.name,
                username: formData.username,
                email: formData.email,
                password: formData.password,
              },
            )
          : await axios.post(
              `${import.meta.env.VITE_IGAON_SERVER_URL}/api/auth/${method}`,
              {
                email: formData.email,
                password: formData.password,
              },
            );
      if (response.status === 200) {
        toast.success(response.data.message);
        navigate("/feed");
      }
    } catch (err) {
      const result = err.response.data.message;
      if (result === "Invalid Credentials") navigate(`/${method}`);
      toast.error(result);
    } finally {
      setFormData({
        name: "",
        username: "",
        email: "",
        password: "",
      });
    }
  }

  function validatorCheck(key, value) {
    if (!value.trim()) return `${key} is required`;

    if (key === "email") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
        return "Invalid email format";
    } else if (key === "password") {
      if (value.length < 6)
        return "password must be at least 6 characters long";
    }
    return "";
  }

  function validate(key, value) {
    setErrors((prev) => ({ ...prev, [key]: validatorCheck(key, value) }));
  }

  return (
    <div className="flex justify-center items-center h-svh">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>{method === "signup" ? "Sign Up" : "Login"}</CardTitle>
          <CardAction>
            <Link
              to={method === "signup" ? "/" : "/signup"}
              className="text-sm text-primary"
            >
              {method === "signup"
                ? "Already have an account? Login"
                : "Don't have an account? Sign up"}
            </Link>
          </CardAction>
        </CardHeader>
        <CardContent>
          <form
            id="form"
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
          >
            <div className="flex flex-col">
              {fields.map((field) => {
                return (
                  <div key={field.id} className="grid gap-2">
                    <Label htmlFor={field.field}>
                      {field.field.toUpperCase()}
                    </Label>
                    <Input
                      id={field.field}
                      type={field.type}
                      required
                      value={formData[field.field]}
                      onChange={(e) => {
                        setFormData({
                          ...formData,
                          [field.field]: e.target.value,
                        });
                      }}
                      onBlur={() =>
                        validate(field.field, formData[field.field])
                      }
                    />
                    <p className="text-red-600 min-h-[24px]">
                      {errors[field.field]}
                    </p>
                  </div>
                );
              })}
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <Button type="submit" form="form" className="w-full">
            {method === "signup" ? "Create Account" : "Login"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
