import '../../styles/Home.css';
import { useContext } from 'react';
import { type User } from '@Shared/User';
import { ErrorMessage, Field, Form, Formik, type FormikHelpers } from 'formik';
import { AuthContext } from '../../App';
import { useNavigate } from 'react-router';
import { jwtDecode } from "jwt-decode";
import { type UserPayload } from '@Shared/UserPayload';

const initialValues: User = {
    email: '',
    password_hash: ''
};
export function LoginForm() {
    const navigate = useNavigate();
    const auth = useContext(AuthContext);
    const { user, setUser } = auth;


    async function handleLogin(values: User, { setSubmitting, resetForm, setFieldError }: FormikHelpers<User>) {

        setSubmitting(true);
        //console.log(values); 
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/login/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(values),
            });

            const data = await res.json();
            if (!res.ok) {
                const message: string = data.message;
                if (message.includes("User")) {
                    setFieldError('email', message);
                    return;
                }
                if (message.includes("Invalid password")) {
                    setFieldError("password_hash", message);
                    return;
                }
                return;
            }

            console.log(data);
            const token = data.token;
            const decodedUser: UserPayload = jwtDecode(token);
            setUser({ ...user, email: decodedUser.email });
            localStorage.setItem('token', token);
            resetForm();
            navigate("/desks/");

        } catch (error) {
            console.log(error);
        } finally {
            setSubmitting(false);
        }

    };


    return (
        <Formik<User>
            initialValues={initialValues}
            onSubmit={handleLogin}
        >
            {({ isSubmitting }) => (
                    <Form className='loginform'>
                        <div>
                            <div>
                                <label htmlFor='email' className='form-label'>Email</label>
                                <Field name='email' type='email' className='form-control' required />

                                <div className='text-danger'>
                                    {/* Doens't work atm :( */}
                                    <ErrorMessage name='email' />
                                </div>
                            </div>
                            <div>
                                <label htmlFor='password_hash' className='form-label'>Password</label>
                                <Field type='password' name='password_hash' className='form-control' required />
                                <div className='text-danger'>
                                    {/* Doens't work atm :( */}
                                    <ErrorMessage name='password_hash' />
                                </div>
                            </div>

                        </div>
                        <button className="login-button-form" type='submit' disabled={isSubmitting}>{isSubmitting ? 'Logging in...' : 'Login'}</button>
                    </Form>
            )}


        </Formik>
    );
};