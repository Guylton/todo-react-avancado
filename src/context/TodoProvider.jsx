import { useCallback, useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage.js';
import { TodoContext } from './TodoContext.js';

export default function TodoProvider({ children }) {
    const [tarefas, setTarefas] = useLocalStorage('todo-react-avancado:tarefas', []);
    const [filtro, setFiltro] = useState('todas');

    function adicionarTarefa(texto) {
        const textoLimpo = texto.trim();

        if (!textoLimpo) {
            return;
        }

        const novaTarefa = {
            id: crypto.randomUUID(),
            texto: textoLimpo,
            concluida: false,
        };

        setTarefas((atuais) => [...atuais, novaTarefa]);
    }

    const alternarTarefa = useCallback((id) => {
        setTarefas((atuais) =>
            atuais.map((tarefa) =>
                tarefa.id === id
                    ? { ...tarefa, concluida: !tarefa.concluida }
                    : tarefa,
            ),
        );
    }, [setTarefas]);

    const removerTarefa = useCallback((id) => {
        setTarefas((atuais) => atuais.filter((tarefa) => tarefa.id !== id));
}, [setTarefas]);

    return (
        <TodoContext.Provider
            value={{ tarefas, filtro, setFiltro, adicionarTarefa, alternarTarefa, removerTarefa }}
        >
            {children}
        </TodoContext.Provider>
    );
}