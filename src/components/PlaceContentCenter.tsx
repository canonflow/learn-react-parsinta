import * as React from 'react';

const PlaceContentCenter: React.FC<React.PropsWithChildren> = ({ children }) => {
    return (
        <div className={'bg-black'}>
            <div className={'bg-slate-100 text-slate-700 min-h-screen flex items-center justify-center tracking-tight'}>
                <div className={'max-w-lg w-full'}>{children}</div>
            </div>
        </div>
    );
};

export default PlaceContentCenter;
