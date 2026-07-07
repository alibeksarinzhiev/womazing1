
import RegisterForm from "@/widgets/auth/register/ui/register";

const Register = () => {
  const data = {
    email: "alibek@gmail.com",
    password: "test123",
  };
  return <RegisterForm data={data} />;
};

export default Register;
