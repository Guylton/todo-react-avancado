import { useEffect, useState } from 'react';

export default function useLocalStorage(chave, valorInicial) {
    const [valor, setValor] = useState(() => {
        try {
            const valorSalvo = window.localStorage.getItem(chave);
            return valorSalvo === null ? valorInicial : JSON.parse(valorSalvo);
        } catch {
            return valorInicial;
        }
    });

    useEffect(() => {
        try {
            window.localStorage.setItem(chave, JSON.stringify(valor));
        } catch (erro) {
            console.warn('Falha ao salvar no localStorage.', erro);
        }
    }, [chave, valor]);

    return [valor, setValor];
}