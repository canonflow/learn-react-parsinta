import * as React from 'react';

interface IInput extends React.InputHTMLAttributes<HTMLInputElement> {
    type: 'text' | 'password' | 'email' | 'password_confirmation';
}

const Input: React.FC<React.PropsWithChildren<IInput>> = ({ type = 'text', ...props }) => {
    return <input {...props} className={'border-slate-300 shadow-sm rounded-lg'} type={type} />;
};

export default Input;
