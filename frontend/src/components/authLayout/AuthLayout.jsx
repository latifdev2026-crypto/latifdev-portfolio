import React, { Children } from 'react';
import {Link} from 'react-router-dom';

const AuthLayout = ({children,title,subTitle}) => {
  return (
    <div className="flex min-h-screen items-center justify-center
     bg-slate-50  px-4 py-10 ">
        <div className="w-full max-w-sm my-2">
            <div className="mb-8 text-center">
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                    {title}
                </h1>
                <p className="text-[0.8rem] sm:text-sm mt-2 text-slate-500">
                    {subTitle}
                </p>
            </div>
            <div className="rounded-2xl border border-slate-200
             bg-white p-6 shadow-sm sm:p-8">
                {children}
            </div>
            <p className="mt-6 text-center text-xs text-slate-400">
                JWT Authentication System
            </p>
        </div>
    </div>
  )
}

export default AuthLayout