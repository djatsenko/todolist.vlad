import { Formik, Form, useField } from 'formik';
import { Link, Navigate } from 'react-router-dom';
import { useState } from 'react';
import * as Yup from 'yup';
import { API_BASE_URL, getErrorMessage } from '../../api';

import '../loginPage/LoginPage.css';
import './RegisterPage.css';

const MyTextInput = ({ label, ...props }) => {
    const [field, meta] = useField(props);
    return (
        <>
            <label htmlFor={props.id || props.name}>{label}</label>
            <input {...field} {...props} />
            {meta.touched && meta.error ? (
                <div className='error'>{meta.error}</div>
            ) : null}
        </>
    );
};

const RegisterPage = () => {
    const [isRegisteredIn, setIsRegisteredIn] = useState(false);
    const [requestError, setRequestError] = useState('');

    const canLoginWithCredentials = async (username, password) => {
        try {
            const response = await fetch(`${API_BASE_URL}/users/get-token`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password }),
            });

            return response.ok;
        } catch {
            return false;
        }
    };

    const handleSubmit = async (values, { setSubmitting }) => {
        setRequestError('');

        const payload = {
            username: values.email.trim().toLowerCase(),
            firstname: values.firstname.trim(),
            lastname: values.lastname.trim(),
            newPassword: values.newPassword,
        };

        try {
            const response = await fetch(`${API_BASE_URL}/users`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            if (response.ok) {
                setIsRegisteredIn(true);
            } else {
                if (response.status === 422) {
                    const alreadyExists = await canLoginWithCredentials(payload.username, values.newPassword);

                    if (alreadyExists) {
                        setRequestError('This email is already registered. Use Login page.');
                    } else {
                        setRequestError('Validation failed. Use a new email and password with at least 6 characters.');
                    }
                } else {
                    setRequestError(await getErrorMessage(response));
                }
            }
        } catch (error) {
            setRequestError('Network error. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    if (isRegisteredIn) {
        return <Navigate to='/login' />;
    }

    return (
        <div className='register-page'>
            <Formik
                initialValues={{
                    email: '',
                    firstname: '',
                    lastname: '',
                    newPassword: '',
                }}
                validationSchema={Yup.object({
                    email: Yup.string()
                        .email('Invalid email format')
                        .max(64, 'Email must be at most 64 characters')
                        .required('Required field'),
                    firstname: Yup.string()
                        .min(2, 'Minimum 2 characters')
                        .required('Required field'),
                    lastname: Yup.string()
                        .min(2, 'Minimum 2 characters')
                        .required('Required field'),
                    newPassword: Yup.string()
                        .required('Required field')
                        .min(6, 'Password should be at least 6 characters'),
                })}
                onSubmit={handleSubmit}
            >
                <Form className='form'>
                    <h2>REGISTRATION</h2>
                    <MyTextInput
                        label='Email'
                        id='email'
                        name='email'
                        type='email'
                        autoComplete='off'
                    />
                    <MyTextInput
                        label='Firstname'
                        id='firstname'
                        name='firstname'
                        type='text'
                        autoComplete='off'
                    />
                    <MyTextInput
                        label='Lastname'
                        id='lastname'
                        name='lastname'
                        type='text'
                        autoComplete='off'
                    />
                    <MyTextInput
                        label='Password'
                        id='newPassword'
                        name='newPassword'
                        type='password'
                        autoComplete='off'
                    />
                    {requestError && <div className='error'>{requestError}</div>}
                    <button type='submit'>Create an account</button>
                    <p className='alreadyRegistered'>Already have an account? <Link to='/login'>LOGIN</Link></p>
                </Form>
            </Formik>
        </div>
    );
};

export default RegisterPage;
