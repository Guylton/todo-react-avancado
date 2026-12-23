# Todo React Avançado

Lista de tarefas feita com React. A aplicação permite adicionar, concluir,
reabrir, remover e filtrar tarefas entre todas, concluídas e pendentes.

## Tecnologias

- React e Vite
- JavaScript e CSS mobile-first
- Context API para compartilhar tarefas, filtros e ações
- Hook `useLocalStorage` para salvar as tarefas no navegador
- `memo` e `useCallback` para reduzir renderizações dos itens da lista

## Organização

- `src/components/` contém o formulário, os filtros, a lista e seus itens.
- `src/context/` contém o contexto e o provider das tarefas.
- `src/hooks/` contém o hook de persistência.

## Como rodar localmente

Com o Node.js instalado, baixe ou clone o repositório. Abra um terminal
na pasta que contém o `package.json` e rode estes comandos.

```bash
npm install
npm run dev
```

Abra no navegador o endereço exibido ao lado de **Local** no terminal.
No PowerShell do Windows, também dá para usar `npm.cmd install` e
`npm.cmd run dev`.