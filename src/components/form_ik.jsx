import React from 'react'
import { useFormik } from 'formik'
import * as Yup from 'yup'

function SignupForm() {
    const formik = useFormik({
        initialValues: {
            username: '',
            email: '',
            password: ''
        },
        validationSchema: Yup.object({
            username: Yup.string()
            .min(4, 'at least 4 char')
            .required('username required'),
            email: Yup.string()
            .email('add your email')
            .required('email required'),
            password: Yup.string()
            .min(5, 'at least 5 char')
            .max(8, 'maximum 8 char')
            .required('password required'),
        }),
        onSubmit: (value, { resetForm }) => {
            console.log('data', value)
            resetForm()
        }
    })
  return (
    <>
    <form onSubmit={formik.handleSubmit}>
        <div>
            <label>Username</label>
            <input type="text" name="username" 
            placeholder='username'
            onChange={formik.handleChange}
            value={formik.values.username}
            onBlur={formik.handleBlur}
            />
            {formik.errors.username && formik.touched.username &&(
                <p style={{color: 'red'}}>{formik.errors.username}</p>
            )}
        </div>
        <div>
            <label>Email</label>
            <input type="email" name="email" 
            placeholder='username'
            onChange={formik.handleChange}
            value={formik.values.email}
            onBlur={formik.handleBlur}
            />
            {formik.errors.email && formik.touched.email &&(
                <p style={{color: 'red'}}>{formik.errors.email}</p>
            )}
        </div>
        <div>
            <label>Password</label>
            <input type="password" name="password" 
            placeholder='username'
            onChange={formik.handleChange}
            value={formik.values.password}
            onBlur={formik.handleBlur}
            />
            {formik.errors.password && formik.touched.password &&(
                <p style={{color: 'red'}}>{formik.errors.password}</p>
            )}
        </div>
        <button type="submit">Submit</button>
    </form>
    </>
  )
}

export default SignupForm