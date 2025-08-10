import PlaceContentCenter from '../components/PlaceContentCenter.tsx';
import Counter from '../components/Counter.tsx';

const CounterExample = () => {
    return (
        <PlaceContentCenter>
            <Counter initialValue={10} />
        </PlaceContentCenter>
    );
};

export default CounterExample;
