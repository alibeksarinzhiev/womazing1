import type { IUser } from "../model";

interface IRegisterFormProps {
  data: IUser;
}

const RegisterForm = ({ data }: IRegisterFormProps) => {
  return (
    <form className="flex flex-col mx-auto ">
      <label>
        <p>Email</p>
        <input defaultValue={data.email} type="text" />
      </label>
      <label>
        <p>Пароль</p>
        <input defaultValue={data.password} type="text" />
      </label>
    </form>
  );
};

export default RegisterForm;
