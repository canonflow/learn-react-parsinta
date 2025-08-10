import * as React from 'react';
import Button from './Button.tsx';
import { useState } from 'react';

interface ICounterProps {
    initialValue: number;
}

const Counter: React.FC<ICounterProps> = ({ initialValue }) => {
    const [count, setCount] = useState(initialValue);
    const handleClick = () => {
        // setCount(count + 1); // Kalau ini, hanya dijalankan 1 kali saja.
        setCount((prevState) => prevState + 1);
    };

    return (
        <>
            <h1 className={'text-5xl font-bold mb-5'}>{count}</h1>
            <div className={'flex gap-4'}>
                <Button onClick={handleClick}>+1</Button>
                <Button
                    onClick={() => {
                        handleClick();
                        handleClick();
                        handleClick();
                    }}>
                    +3
                </Button>
            </div>
        </>
    );
};

export default Counter;
