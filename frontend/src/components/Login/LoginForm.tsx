import '../../styles/Home.css';
import { useContext } from 'react';
import { type User } from '@Shared/User';
import { ErrorMessage, Field, Form, Formik, type FormikHelpers } from 'formik';
import { AuthContext } from '../../App';
import { useNavigate } from 'react-router';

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
        console.log(values); 
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/login/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(values),
            });
            console.log(res);
            const data = await res.json(); 
            if (!res.ok) {
                const message = data.message || ""; 
                //const errText = await res.json();
                console.log(message);
                if (message.includes("Email")) {
                    setFieldError("email", message); 
                    setFieldTouched("email", true, false);
                }
                if (message.includes("password")) {
                    setFieldError("password_hash", message); 
                    setFieldTouched("password_hash", true, false);
                }
               
                return; 
                //alert(`something went wrong, ${errText.message}`);
            }

            //const user = (await res.json()) as User; 
            console.log(`logged in token data: ${data.token}`);
            console.log(`logged in user data: ${data.user}`);
            setUser(data.user); 
            localStorage.setItem('token', data.token);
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
                            <ErrorMessage name='email'/>
                        </div>
                    </div>
                    <div>
                        <label htmlFor='password' className='form-label'>Password</label>
                        <Field name='password_hash' className='form-control'/>
                        <div>
                            <ErrorMessage name='password_hash'/>
                        </div>
                    </div>
                    <button type='submit' disabled={isSubmitting}>{isSubmitting ? 'Logging in...' : 'Login'}</button>
                </Form>
            )}

            
        </Formik>
    );
};

/* 


    function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
        const { name, value } = e.target;
        setUser({ ...user, [name]: value });
    };
<Form>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                    <Form.Label>Email address</Form.Label>
                    <Form.Control
                        type="email"
                        name="email"
                        value={user.email}
                        placeholder="Enter email"
                        required={true}
                        onChange={handleInputChange}
                    />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formBasicPassword">
                    <Form.Label>Password</Form.Label>
                    <Form.Control
                        type="password"
                        name="password"
                        value={user.password_hash}
                        placeholder="Password"
                        required={true}
                        onChange={handleInputChange} />
                </Form.Group>
                <Button disabled={isSubmitting}>{isSubmitting ? 'Logging in...' : 'Login'}</Button>
            </Form>
*/