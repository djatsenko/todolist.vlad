import { Formik, Form, useField } from 'formik';
import * as Yup from 'yup';
import { useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { API_BASE_URL, getErrorMessage } from '../../api';

import './LoginPage.css';
import '../registerPage/RegisterPage.css';

const MyTextInput = ({ label, ...props }) => {
    const [field, meta] = useField(props);
    return (
        <>
            <label htmlFor={props.name}>{label}</label>
            <input {...field} {...props} />
            {meta.touched && meta.error ? (
                <div className="error">{meta.error}</div>
            ) : null}
        </>
    );
};

const LoginPage = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [requestError, setRequestError] = useState('');
    const { login } = useAuth();

    const handleSubmit = async (values, { setSubmitting }) => {
        setRequestError('');

        try {
            const response = await fetch(`${API_BASE_URL}/users/get-token`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username: values.email,
                    password: values.password,
                }),
            });

            if (response.ok) {
                const data = await response.json();
                login(data.access_token);
                setIsLoggedIn(true);
            } else {
                setRequestError(await getErrorMessage(response));
            }
        } catch (error) {
            setRequestError('Network error. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    if (isLoggedIn) {
        return <Navigate to='/todo' />;
    }

    return (
        <Formik
            initialValues={{
                email: '',
                password: '',
            }}
            validationSchema={Yup.object({
                email: Yup.string()
                    .email('Invalid email format')
                    .required('Required field'),
                password: Yup.string()
                    .min(2, 'Minimum 2 characters')
                    .required('Required field'),
            })}
            onSubmit={handleSubmit}
        >
            <Form className='form'>
                <h2>LOGIN</h2>
                <MyTextInput
                    label='Email'
                    id='email'
                    name='email'
                    type='email'
                    autoComplete='off'
                />
                <MyTextInput
                    label='Password'
                    id='password'
                    name='password'
                    type='password'
                    autoComplete='off'
                />
                {requestError && <div className='error'>{requestError}</div>}
                <button type='submit'>Sign in</button>
                <p className='alreadyRegistered'>Don't have an account? <Link to='/'>REGISTER</Link></p>
            </Form>
        </Formik>
    );
};

export default LoginPage;
