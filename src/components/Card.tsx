import * as React from 'react';

type CardComponent = React.FC<React.PropsWithChildren> & {
    Title: React.FC<React.PropsWithChildren>;
    Body: React.FC<React.PropsWithChildren>;
    Footer: React.FC<React.PropsWithChildren>;
};

const Card: CardComponent = ({ children }) => {
    return <div className={'shadow rounded-lg overflow-hidden bg-white'}>{children}</div>;
};

const Title: React.FC<React.PropsWithChildren> = ({ children }) => {
    return (
        <div className={'p-4 border-b border-gray-300'}>
            <h1 className={'text-xl font-semibold'}>{children}</h1>
        </div>
    );
};

const Body: React.FC<React.PropsWithChildren> = ({ children }) => {
    return <div className={'leading-relaxed p-4'}>{children}</div>;
};

const Footer: React.FC<React.PropsWithChildren> = ({ children }) => {
    return <h1 className={'bg-slate-50 p-4'}>{children}</h1>;
};

Card.Title = Title;
Card.Body = Body;
Card.Footer = Footer;

export default Card;
