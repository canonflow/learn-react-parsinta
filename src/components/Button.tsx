import * as React from 'react';
import clsx from 'clsx';

interface IButtonProps extends React.HTMLProps<HTMLButtonElement> {
    type?: 'button' | 'submit' | 'reset' | undefined;
    // onClick?: () => void | string | undefined;
    className?: string;
}

const Button: React.FC<React.PropsWithChildren<IButtonProps>> = (props) => {
    const { type = 'submit', className = 'bg-black', children, disabled } = props;
    return (
        <button
            {...props}
            type={type}
            disabled={disabled}
            className={clsx(
                className,
                `[&>svg]:size-5 [&>svg]:stroke-1 whitespace-nowrap inline-flex justify-center items-center gap-x-2 text-white px-4 py-2 h-10 rounded-lg hover:cursor-pointer hover:opacity-80 active:scale-95 transition duration-150 ease-in-out`,
            )}>
            {children}
        </button>
    );
};

export default Button;
