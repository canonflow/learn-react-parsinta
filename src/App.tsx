import PlaceContentCenter from './components/PlaceContentCenter.tsx';
import Card from './components/Card.tsx';
import Button from './components/Button.tsx';
import { BookmarkIcon } from '@heroicons/react/24/outline';
import Input from './components/Input.tsx';

const App = () => {
    return (
        <PlaceContentCenter>
            <Card>
                <Card.Title>Sign up for new account!</Card.Title>
                <Card.Body>
                    <div className='mb-6'>
                        <label htmlFor='name' className={'mr-3'}>
                            Name :
                        </label>
                        <Input type={'text'} name={'text'} id={'name'} />
                    </div>
                </Card.Body>
                <Card.Footer>
                    <Button>
                        <BookmarkIcon />
                        Register
                    </Button>
                </Card.Footer>
            </Card>
        </PlaceContentCenter>
    );
};

export default App;
