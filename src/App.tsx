import PlaceContentCenter from './components/PlaceContentCenter.tsx';
import Card from "./components/Card.tsx";
import {useRef} from "react";
import Button from "./components/Button.tsx";
import Input from "./components/Input.tsx";

const App = () => {
    const inputRef = useRef<HTMLInputElement>(null);

    const handleClick = () => {
        console.log(inputRef.current);
        // tick.current += 1;
        // console.log(tick.current);
        // const nextTick = tick + 1;
        // setTick(nextTick);
        // console.log(nextTick);
    }
    return (
        <PlaceContentCenter>
            <Card>
                <Card.Title>useRef Hooks</Card.Title>
                <Card.Body>
                    <Input placeholder={'Email'} type={'text'} isFocused={true} />
                    <Input placeholder={'Password'} type={'text'} isFocused={false} />
                    <Button
                        onClick={handleClick}
                    >
                        Tick
                    </Button>
                </Card.Body>
                <Card.Footer>
                    {/*You clicked {tick.current} time(s)*/}
                </Card.Footer>
            </Card>
        </PlaceContentCenter>
    );
};

export default App;
