import React from 'react';
import { Head, useForm } from '@inertiajs/react';

export default function Login() {

    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('login.store'));
    };

    return (
        <>
            <Head title="Login" />

            <div className="min-h-screen flex items-center justify-center bg-gray-100">

                <div className="w-full max-w-md bg-white p-8 rounded-xl shadow">

                    <h1 className="text-2xl font-bold text-center mb-6">
                        Login
                    </h1>

                    <form onSubmit={submit}>

                        <div className="mb-4">
                            <label className="block mb-2">
                                Email
                            </label>

                            <input
                                type="email"
                                value={data.email}
                                onChange={e => setData('email', e.target.value)}
                                className="w-full border rounded-lg px-3 py-2"
                            />

                            {errors.email && (
                                <div className="text-red-500 text-sm mt-1">
                                    {errors.email}
                                </div>
                            )}
                        </div>

                        <div className="mb-4">
                            <label className="block mb-2">
                                Password
                            </label>

                            <input
                                type="password"
                                value={data.password}
                                onChange={e => setData('password', e.target.value)}
                                className="w-full border rounded-lg px-3 py-2"
                            />

                            {errors.password && (
                                <div className="text-red-500 text-sm mt-1">
                                    {errors.password}
                                </div>
                            )}
                        </div>

                        <div className="flex items-center mb-5">
                            <input
                                type="checkbox"
                                checked={data.remember}
                                onChange={e => setData('remember', e.target.checked)}
                            />

                            <label className="ml-2 text-sm">
                                Remember me
                            </label>
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                        >
                            {processing ? 'Loading...' : 'Login'}
                        </button>

                    </form>

                </div>
            </div>
        </>
    );
}