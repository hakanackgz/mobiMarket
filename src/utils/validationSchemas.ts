import * as Yup from 'yup';

const SignupSchema = Yup.object().shape({
  name: Yup.string()
    .min(10, 'Too Short!')
    .max(50, 'Too Long!')
    .required('Required'),
  phone: Yup.string()
    .min(11, 'Too Short!')
    .max(15, 'Too Long!')
    .required('Required'),
  password: Yup.string().min(8, 'Too Short!').required('Required'),
  rePassword: Yup.string().min(8, 'Too Short!').required('Required'),
  email: Yup.string().email('Invalid email').required('Required'),
});

const SigInSchema = Yup.object().shape({
  password: Yup.string().min(8, 'Too Short!').required('Required'),
  email: Yup.string().email('Invalid email').required('Required'),
});
export { SignupSchema,SigInSchema };
