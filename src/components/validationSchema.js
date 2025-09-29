import * as Yup from "yup";

const validationSchema = Yup.object().shape({
  email: Yup.string().email("Please enter a valid email").required(),
  password: Yup.string()
    .required()
    .matches(/[A-Z]/, "Please enter one capital letter at least")
    .matches(/[a-z]/, "Please enter one small letter at least")
    .matches(/[0-9]/, "Please enter one digit at least")
    .matches(/[^A-Za-z0-9]/, "Please enter one special character at least")
    .min(8, "Password must be at least 8 characters"),
});

export default validationSchema;