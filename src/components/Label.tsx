import * as React from 'react';

interface ILabelProps {
    value?: string;
    htmlFor?: string;
}

const Label: React.FC<React.PropsWithChildren<ILabelProps>> = (props) => {
    const { value, children } = props;
    return (
        <label className={'text-slate-600 mb-1 block'} {...props}>
            {value || children}
        </label>
    );
};

export default Label;
