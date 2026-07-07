import type { IUser } from "../model";

interface IRegisterFormProps {
  data: IUser;
}

const RegisterForm = ({ data }: IRegisterFormProps) => {
  return (
    <form>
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
