import * as React from 'react';
import clsx from 'clsx';

interface IButtonProps {
    type?: 'button' | 'submit' | 'reset' | undefined;
    onClick?: () => void | string | undefined;
    className?: string;
}

const Button: React.FC<React.PropsWithChildren<IButtonProps>> = (props) => {
    const { type = 'submit', className = 'bg-black', children } = props;
    return (
        <button
            {...props}
            type={type}
            className={clsx(
                className,
                `[&>svg]:size-5 [&>svg]:stroke-1 flex items-center gap-x-2 text-white px-4 py-2 rounded hover:cursor-pointer hover:opacity-80 active:scale-95 transition duration-150 ease-in-out`,
            )}>
            {children}
        </button>
    );
};

export default Button;
