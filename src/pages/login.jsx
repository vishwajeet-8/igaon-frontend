import { AuthCard } from "@/components/ui/authCard";
const loginFields = [
  { id: 3, field: "email", type: "email", placeholder: "john@example.com" },
  { id: 4, field: "password", type: "password", placeholder: "********" },
];
function Login() {
  return <AuthCard method="login" fields={loginFields} />;
}

export default Login;
