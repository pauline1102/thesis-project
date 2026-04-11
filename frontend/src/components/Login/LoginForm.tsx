import '../../styles/Home.css';
import { useContext } from 'react';
import { type User } from '@Shared/User';
import { ErrorMessage, Field, Form, Formik, type FormikHelpers } from 'formik';
import { AuthContext } from '../../App';
import { useNavigate } from 'react-router';
import { jwtDecode } from "jwt-decode";

const initialValues:User = {
    email: '',
    password_hash: ''
};
export function LoginForm() {
    const navigate = useNavigate(); 
    const auth = useContext(AuthContext);
    const {setUser} = auth; 


    async function handleLogin(values: User, { setSubmitting, resetForm, setFieldError, setFieldTouched }: FormikHelpers<User>) {
  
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
                const message = data.message || ""; 
                if (message.includes("Email")) {
                    setFieldError("email", message); 
                    setFieldTouched("email", true, false);
                }
                if (message.includes("password")) {
                    setFieldError("password_hash", message); 
                    setFieldTouched("password_hash", true, false);
                }
               
                return; 
            }

            
            const token = data.token;
            const decodedUser:User = jwtDecode(token);
            setUser(decodedUser); 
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
            {({isSubmitting}) => (
                <Form>
                    <div>
                        <label htmlFor='email' className='form-label'>Email</label>
                        <Field name='email' type='email' className='form-control'/>
                        <div className='text-danger'>
                            {/* Doens't work atm :( */}
                            <ErrorMessage name='email'/>
                        </div>
                    </div>
                    <div>
                        <label htmlFor='password' className='form-label'>Password</label>
                        <Field name='password_hash' className='form-control'/>
                        <div>
                            {/* Doens't work atm :( */}
                            <ErrorMessage name='password_hash'/>
                        </div>
                    </div>
                    <button type='submit' disabled={isSubmitting}>{isSubmitting ? 'Logging in...' : 'Login'}</button>
                </Form>
            )}

            
        </Formik>
    );
};