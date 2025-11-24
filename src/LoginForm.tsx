import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import styles from "./LoginForm.module.scss";
import { useNavigate } from "react-router-dom";

interface LoginFormValues {
  email: string;
  password: string;
  age: number;
}


const schema = yup.object({
  email: yup
    .string()
    .email("Некорректный формат email")
    .required("Email обязателен"),
  password: yup
    .string()
    .min(6, "Пароль должен быть не менее 6 символов")
    .required("Пароль обязателен"),
    age: yup
    .number()
    .typeError("Возраст должен быть числом")
    .required("Возраст обязателен")
    .min(18, "Возраст должен быть 18+"),
});

export default function LoginForm() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<LoginFormValues>({
    resolver: yupResolver(schema)
  });

  const onSubmit = (data: LoginFormValues) => {
    console.log("Данные формы:", data);
    alert("Все ок");
    navigate("/profile", { state: { user: data } });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
      <h2 className={styles.title}>Форма входа</h2>

      {/* Поле email */}
      <div className={styles.field}>
        <label>Email:</label>
        <input
          type="text"
          {...register("email")}
          className={errors.email ? styles.inputError : ""}
        />
        <p className={styles.error}>{errors.email?.message}</p>
      </div>

 {/* Возраст */}
      <div className={styles.field}>
        <label>Возраст:</label>
        <input
          type="number"
          {...register("age", { valueAsNumber: true })}
          className={errors.age ? styles.inputError : ""}
        />
        <p className={styles.error}>{errors.age?.message}</p>
      </div>
      {/* Поле пароль */}
      <div className={styles.field}>
        <label>Пароль:</label>
        <input
          type="password"
          {...register("password")}
          className={errors.password ? styles.inputError : ""}
        />
        <p className={styles.error}>{errors.password?.message}</p>
      </div>

      <button type="submit" className={styles.button}>Войти</button>
    </form>
  );
}
