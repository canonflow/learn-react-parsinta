import Card from "./Card.tsx";
import Button from "./Button.tsx";
import Input from "./Input.tsx";
import React, {useState} from "react";

interface Task {
    id: number;
    name: string;
    complete: boolean;
}


const Todo = () => {
    const [newTask, setNewTask] = useState('');
    const [tasks, setTasks] = useState<Task[]>([]);

    const handleAddTask = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setTasks(prevTasks => [...prevTasks, {
            id: Math.floor(Math.random() * Date.now()),
            name: newTask,
            complete: false,
        }]);
        setNewTask('');
    }

    const handleCompleteTask = (id: number) => {
        const updatedTask: Task[] = tasks.map((task) => {
            return task.id === id
                ? {...task, complete: !task.complete}
                : task
        });

        setTasks(updatedTask)
    }

    const handleRemoveTask = (id: number) => {
        const removedTasks: Task[] = tasks.filter((task) => task.id !== id);
        setTasks(removedTasks);
    }

    return <Card>
        <Card.Title>ToDo</Card.Title>
        <Card.Body>
            <form className={'mb-4'} onSubmit={handleAddTask}>
                <div className="flex items-center gap-x-2">
                    <Input
                        type={'text'}
                        value={newTask}
                        onChange={(event) => setNewTask(event.target.value)}
                    />
                    <Button type={'submit'}>Add task</Button>
                </div>
            </form>
            {tasks.length > 0 ? (
                <ol className={'space-y-2'}>
                    {tasks.map((task) => (
                        <li key={task.id} className={'flex items-center justify-between'}>
                            <span className={'font-medium'}>{task.name} ({task.complete ? 'Complete' : 'Incomplete'})</span>
                            <div className={'flex items-center gap-x-2'}>
                                <Button
                                    className={'bg-green-900 disabled:gray-500'}
                                    onClick={() => handleCompleteTask(task.id)}
                                    // disabled={task.complete}
                                >
                                    Mark as {task.complete ? 'Complete': 'Incomplete'}
                                </Button>
                                <Button
                                    className={'bg-red-900 disabled:gray-500'}
                                    onClick={() => handleRemoveTask(task.id)}
                                >
                                    Remove
                                </Button>
                            </div>
                        </li>
                    ))}
                </ol>
            ) : null}
        </Card.Body>
        <Card.Footer>You have {tasks.length} tasks</Card.Footer>
    </Card>
}

export default Todo;