import * as React from 'react';
import {useEffect} from "react";

interface IInput extends React.InputHTMLAttributes<HTMLInputElement> {
    type: 'text' | 'password' | 'email' | 'password_confirmation';
    onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
    value?: string;
    isFocused?: boolean;
}

const Input: React.FC<React.PropsWithChildren<IInput>> = ({ type = 'text', isFocused = false,...props }) => {
    const inputRef = React.useRef<HTMLInputElement>();

    useEffect(() => {
        if (isFocused) {
            inputRef.current.focus();
        }
    }, [])

    return (
        <input
            ref={inputRef}
            {...props}
            className={
                'transition duration-300 w-full focus:outline-none focus:ring-blue-200 focus:border-blue-400 border-slate-300 shadow-sm rounded-lg'
            }
            type={type}
        />
    );
};

export default Input;
