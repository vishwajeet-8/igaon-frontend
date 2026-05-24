import { AuthCard } from "@/components/ui/authCard";

const signupFields = [
  {
    id: 1,
    field: "name",
    type: "text",
    placeholder: "John Doe",
  },
  { id: 2, field: "username", type: "text", placeholder: "john_doe" },
  { id: 3, field: "email", type: "email", placeholder: "john@example.com" },
  { id: 4, field: "password", type: "password", placeholder: "********" },
];

function Signup() {
  return <AuthCard method="signup" fields={signupFields} />;
}

export default Signup;
