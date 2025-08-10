import PlaceContentCenter from '../components/PlaceContentCenter.tsx';
import Card from '../components/Card.tsx';
import Button from '../components/Button.tsx';
import { BookmarkIcon } from '@heroicons/react/24/outline';
import Input from '../components/Input.tsx';
import Label from '../components/Label.tsx';
import { useState } from 'react';

const FormExample = () => {
    const [form, setForm] = useState({
        name: '',
        email: '',
    });

    const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [event.target.name]: event.target.value });
    }

    const submit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        console.log(form)
    }

    return (
        <PlaceContentCenter>
            <Card>
                <Card.Title>Sign up for new account!</Card.Title>
                <form onSubmit={submit}>
                    <Card.Body>
                        <p className={'mb-5 border rounded-lg p-4'}>
                            <p>Name: {form.name || '-'}</p>
                            <p>Email: {form.email || '-'}</p>
                        </p>
                        <div className='mb-6'>
                            <Label htmlFor='name' value={'Name'} />
                            <Input
                                placeholder={'Enter your name'}
                                onChange={onChange}
                                value={form.name}
                                type={'text'}
                                name={'name'}
                                id={'name'}
                            />
                        </div>
                        <div className='mb-6'>
                            <Label htmlFor='email' value={'Email'} />
                            <Input
                                placeholder={'Enter your email'}
                                onChange={onChange}
                                value={form.email}
                                type={'email'}
                                name={'email'}
                                id={'email'}
                            />
                        </div>
                    </Card.Body>
                    <Card.Footer>
                        <Button>
                            <BookmarkIcon />
                            Register
                        </Button>
                    </Card.Footer>
                </form>
            </Card>
        </PlaceContentCenter>
    );
};

export default FormExample;
