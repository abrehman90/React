import React from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const schema = z.object({
    username: z.string().min(4, 'atleast 4 char'),
    email: z.string().email('add email'),
    password: z.string().min(4, 'atleast 4 char'),
})

function ReactHookForm() {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(schema),
        defaultValues: {
            username: '',
            email: '',
            password: '',
        },
    })

    const onSubmit = (data) => {
        console.log('data', data)
        reset()
    }

    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <label>Username</label>
                    <input type="text" {...register('username')} />
                    {errors.username && (
                        <p style={{ color: 'red' }}>{errors.username.message}</p>
                    )}
                </div>
                <div>
                    <label>Email</label>
                    <input type="email" {...register('email')} />
                    {errors.email && (
                        <p style={{ color: 'red' }}>{errors.email.message}</p>
                    )}
                </div>
                <div>
                    <label>Password</label>
                    <input type="password" {...register('password')} />
                    {errors.password && (
                        <p style={{ color: 'red' }}>{errors.password.message}</p>
                    )}
                </div>
                <button type="submit" disabled={isSubmitting}>Submit</button>
            </form>
        </>
    )
}

export default ReactHookForm
