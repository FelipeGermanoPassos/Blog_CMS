---
title: "React Hooks: useState e useEffect na Prática"
date: "2025-10-28"
excerpt: "Aprenda a usar os Hooks mais importantes do React com exemplos práticos e boas práticas para aplicações modernas."
author: "Fernanda Costa"
tags: ["React", "JavaScript", "Hooks", "Frontend"]
coverImage: "https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=800&h=400&fit=crop"
---

# React Hooks: useState e useEffect na Prática

React Hooks revolucionaram a forma como escrevemos componentes. Vamos explorar os dois hooks mais importantes: `useState` e `useEffect`.

## useState - Gerenciando Estado

O `useState` permite adicionar estado a componentes funcionais.

### Sintaxe Básica

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Você clicou {count} vezes</p>
      <button onClick={() => setCount(count + 1)}>Incrementar</button>
    </div>
  );
}
```

### Múltiplos Estados

```jsx
function Form() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState(0);

  return (
    <form>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Nome"
      />
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <input
        type="number"
        value={age}
        onChange={(e) => setAge(Number(e.target.value))}
        placeholder="Idade"
      />
    </form>
  );
}
```

### Estado com Objetos

```jsx
function UserProfile() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    age: 0,
  });

  const updateField = (field, value) => {
    setUser((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div>
      <input
        value={user.name}
        onChange={(e) => updateField("name", e.target.value)}
      />
    </div>
  );
}
```

### Estado com Arrays

```jsx
function TodoList() {
  const [todos, setTodos] = useState([]);

  const addTodo = (text) => {
    setTodos([...todos, { id: Date.now(), text }]);
  };

  const removeTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>
          {todo.text}
          <button onClick={() => removeTodo(todo.id)}>Remover</button>
        </li>
      ))}
    </ul>
  );
}
```

## useEffect - Efeitos Colaterais

O `useEffect` executa código após renderização, perfeito para chamadas API, subscrições, etc.

### Efeito Básico

```jsx
import { useState, useEffect } from "react";

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);

    // Cleanup
    return () => clearInterval(interval);
  }, []); // Array vazio = executa uma vez

  return <div>Segundos: {seconds}</div>;
}
```

### Dependências

```jsx
function UserData({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    fetch(`/api/users/${userId}`)
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        setLoading(false);
      });
  }, [userId]); // Reexecuta quando userId muda

  if (loading) return <div>Carregando...</div>;
  return <div>{user?.name}</div>;
}
```

### Async/Await no useEffect

```jsx
function Posts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await fetch("/api/posts");
        const data = await response.json();
        setPosts(data);
      } catch (error) {
        console.error("Erro:", error);
      }
    }

    fetchPosts();
  }, []);

  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}
```

## Exemplos Práticos

### Toggle Dark Mode

```jsx
function DarkModeToggle() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Carrega preferência salva
    const saved = localStorage.getItem("darkMode");
    if (saved) {
      setDarkMode(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    // Salva preferência
    localStorage.setItem("darkMode", JSON.stringify(darkMode));

    // Atualiza classe do body
    document.body.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <button onClick={() => setDarkMode(!darkMode)}>
      {darkMode ? "☀️ Light" : "🌙 Dark"}
    </button>
  );
}
```

### Busca com Debounce

```jsx
function SearchBox() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  useEffect(() => {
    // Debounce
    const timer = setTimeout(() => {
      if (query) {
        fetch(`/api/search?q=${query}`)
          .then((res) => res.json())
          .then(setResults);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Buscar..."
      />
      <ul>
        {results.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

### Form com Validação

```jsx
function SignupForm() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    // Validação em tempo real
    const newErrors = {};

    if (form.email && !form.email.includes("@")) {
      newErrors.email = "Email inválido";
    }

    if (form.password && form.password.length < 6) {
      newErrors.password = "Senha deve ter pelo menos 6 caracteres";
    }

    setErrors(newErrors);
  }, [form]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (Object.keys(errors).length === 0) {
      // Enviar formulário
      console.log("Form válido:", form);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      {errors.email && <span>{errors.email}</span>}

      <input
        type="password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      {errors.password && <span>{errors.password}</span>}

      <button type="submit">Cadastrar</button>
    </form>
  );
}
```

## Boas Práticas

### 1. Não Mutate Estado Diretamente

```jsx
// ❌ Errado
todos[0] = "Nova tarefa";
setTodos(todos);

// ✅ Correto
setTodos(todos.map((todo, i) => (i === 0 ? "Nova tarefa" : todo)));
```

### 2. Use Função no setState para Atualizações Baseadas no Estado Anterior

```jsx
// ❌ Pode causar bugs
setCount(count + 1);

// ✅ Melhor
setCount((c) => c + 1);
```

### 3. Liste Todas as Dependências do useEffect

```jsx
// ❌ Faltando dependências
useEffect(() => {
  console.log(name, age);
}, []); // name e age deveriam estar aqui

// ✅ Correto
useEffect(() => {
  console.log(name, age);
}, [name, age]);
```

### 4. Cleanup em useEffect

```jsx
useEffect(() => {
  const subscription = api.subscribe();

  // ✅ Sempre faça cleanup
  return () => {
    subscription.unsubscribe();
  };
}, []);
```

## Erros Comuns

### Loops Infinitos

```jsx
// ❌ Loop infinito!
useEffect(() => {
  setCount(count + 1);
}); // Sem array de dependências

// ✅ Correto
useEffect(() => {
  setCount(count + 1);
}, []); // Executa uma vez
```

### Chamadas Assíncronas Incorretas

```jsx
// ❌ Errado
useEffect(async () => {
  const data = await fetch("/api");
}); // useEffect não pode ser async

// ✅ Correto
useEffect(() => {
  async function fetchData() {
    const data = await fetch("/api");
  }
  fetchData();
}, []);
```

## Conclusão

`useState` e `useEffect` são fundamentais para:

- ⚡ Gerenciar estado de forma simples
- 🔄 Lidar com efeitos colaterais
- 📊 Criar componentes dinâmicos
- 🎯 Manter código limpo e funcional

Pratique com exemplos reais e você dominará esses hooks em pouco tempo!
