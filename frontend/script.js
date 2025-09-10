class TodoApp {
    constructor() {
        this.API_URL = 'http://localhost:3000/api/todos';
        this.todoForm = document.getElementById('todoForm');
        this.todoInput = document.getElementById('todoInput');
        this.todoList = document.getElementById('todoList');

        this.init();
    }

    init() {
        // Carrega as tarefas quando a página carrega
        this.loadTodos();

        // Event listener para o formulário
        this.todoForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addTodo();
        });
    }

    // 📡 Carrega todas as tarefas do backend
    async loadTodos() {
        try {
            this.showLoading();

            const response = await fetch(this.API_URL);
            const todos = await response.json();

            this.renderTodos(todos);
        } catch (error) {
            console.error('Erro ao carregar tarefas:', error);
            this.showError('Erro ao carregar tarefas. Verifique se o servidor está rodando.');
        }
    }

    // 📡 Adiciona nova tarefa
    async addTodo() {
        const text = this.todoInput.value.trim();

        if (!text) return;

        try {
            const response = await fetch(this.API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ text })
            });

            if (response.ok) {
                this.todoInput.value = '';
                this.loadTodos(); // Recarrega a lista
            } else {
                throw new Error('Erro ao adicionar tarefa');
            }
        } catch (error) {
            console.error('Erro ao adicionar tarefa:', error);
            alert('Erro ao adicionar tarefa');
        }
    }

    // 📡 Deleta uma tarefa
    async deleteTodo(id) {
        if (!confirm('Tem certeza que deseja deletar esta tarefa?')) return;

        try {
            const response = await fetch(`${this.API_URL}/${id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                this.loadTodos(); // Recarrega a lista
            } else {
                throw new Error('Erro ao deletar tarefa');
            }
        } catch (error) {
            console.error('Erro ao deletar tarefa:', error);
            alert('Erro ao deletar tarefa');
        }
    }

    // 📡 Marca/desmarca tarefa como completa
    async toggleComplete(id, completed) {
        try {
            const response = await fetch(`${this.API_URL}/${id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ completed: !completed })
            });

            if (response.ok) {
                this.loadTodos(); // Recarrega a lista
            } else {
                throw new Error('Erro ao atualizar tarefa');
            }
        } catch (error) {
            console.error('Erro ao atualizar tarefa:', error);
            alert('Erro ao atualizar tarefa');
        }
    }

    // 🎨 Renderiza as tarefas na tela
    renderTodos(todos) {
        if (todos.length === 0) {
            this.todoList.innerHTML = '<li class="empty">Nenhuma tarefa encontrada. Adicione uma nova!</li>';
            return;
        }

        this.todoList.innerHTML = todos.map(todo => `
            <li class="${todo.completed ? 'completed' : ''}">
                <span class="todo-text">${todo.text}</span>
                <div class="todo-actions">
                    <button
                        class="btn-complete"
                        onclick="app.toggleComplete(${todo.id}, ${todo.completed})"
                    >
                        ${todo.completed ? '↺' : '✓'}
                    </button>
                    <button
                        class="btn-delete"
                        onclick="app.deleteTodo(${todo.id})"
                    >
                        🗑️
                    </button>
                </div>
            </li>
        `).join('');
    }

    showLoading() {
        this.todoList.innerHTML = '<li class="loading">Carregando tarefas...</li>';
    }

    showError(message) {
        this.todoList.innerHTML = `<li class="empty">${message}</li>`;
    }
}

// Inicia a aplicação quando a página carrega
const app = new TodoApp();
