import { useContext } from 'react';
import { TodoContext } from './context/TodoContext.js';
import TodoProvider from './context/TodoProvider.jsx';
import TodoForm from './components/TodoForm.jsx';
import TodoList from './components/TodoList.jsx';
import TodoFilters from './components/TodoFilters.jsx';

function TelaTodo() {
    const { tarefas } = useContext(TodoContext);

    return (
        <main className="todo-app">
            <h1>Lista de tarefas</h1>
            <p>Tarefas cadastradas ({tarefas.length})</p>
            <TodoForm />
            <TodoFilters />
            <TodoList />
        </main>
    );
}

export default function App() {
    return (
        <TodoProvider>
            <TelaTodo />
        </TodoProvider>
    );
}