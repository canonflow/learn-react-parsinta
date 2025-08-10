import Button from '../components/Button.tsx';
import Card from '../components/Card.tsx';

const CardExample = () => {
    return (
        <div className={'bg-slate-100 text-slate-800 tracking-tight antialiased flex items-center justify-center min-h-screen'}>
            <div className={'max-w-2xl w-full flex items-center gap-x-4'}>
                <Card>
                    <Card.Title>Hello React</Card.Title>
                    <Card.Body>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Accusamus alias culpa deserunt dolor et inventore, itaque maiores
                        nobis odio quasi quibusdam quo, reprehenderit saepe similique suscipit, totam veniam vero vitae.
                    </Card.Body>
                    <Card.Footer>
                        <Button>Register</Button>
                    </Card.Footer>
                </Card>
                <Card>
                    <Card.Title>Hello React</Card.Title>
                    <Card.Body>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Accusamus alias culpa deserunt dolor et inventore, itaque maiores
                        nobis odio quasi quibusdam quo, reprehenderit saepe similique suscipit, totam veniam vero vitae.
                    </Card.Body>
                    <Card.Footer>
                        <Button>Register</Button>
                    </Card.Footer>
                </Card>
            </div>
        </div>
    );
};

export default CardExample;
