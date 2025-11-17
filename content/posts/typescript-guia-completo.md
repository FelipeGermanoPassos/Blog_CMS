---
title: "TypeScript: Guia Completo para Iniciantes"
date: "2025-11-10"
excerpt: "Aprenda TypeScript do zero com este guia prático e completo. Descubra como tipos estáticos podem melhorar seu código JavaScript."
author: "Carlos Mendes"
tags: ["TypeScript", "JavaScript", "Programming", "Tutorial"]
coverImage: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=400&fit=crop"
---

# TypeScript: Guia Completo para Iniciantes

TypeScript é um superset do JavaScript que adiciona **tipagem estática** e outros recursos poderosos à linguagem. Vamos explorar os fundamentos!

## Por que usar TypeScript?

### Vantagens principais:

1. **Detecção precoce de erros**: Bugs são encontrados durante o desenvolvimento
2. **Melhor IntelliSense**: Autocomplete inteligente no editor
3. **Código mais documentado**: Tipos servem como documentação
4. **Refatoração segura**: Mudanças complexas com mais confiança

## Tipos Básicos

### Primitivos

```typescript
// String
let nome: string = "João";

// Number
let idade: number = 25;

// Boolean
let ativo: boolean = true;

// Array
let numeros: number[] = [1, 2, 3];
let palavras: Array<string> = ["a", "b", "c"];
```

### Objetos e Interfaces

```typescript
interface Usuario {
  nome: string;
  email: string;
  idade?: number; // Opcional
}

const usuario: Usuario = {
  nome: "Maria",
  email: "maria@example.com",
};
```

## Funções Tipadas

```typescript
function somar(a: number, b: number): number {
  return a + b;
}

// Arrow function
const multiplicar = (a: number, b: number): number => a * b;

// Função assíncrona
async function buscarDados(id: string): Promise<Usuario> {
  const response = await fetch(`/api/users/${id}`);
  return response.json();
}
```

## Tipos Avançados

### Union Types

```typescript
type Status = "pendente" | "aprovado" | "rejeitado";

function processarStatus(status: Status) {
  console.log(`Status: ${status}`);
}
```

### Generics

```typescript
function primeiro<T>(array: T[]): T | undefined {
  return array[0];
}

const num = primeiro([1, 2, 3]); // number
const str = primeiro(["a", "b"]); // string
```

### Type Guards

```typescript
function processar(valor: string | number) {
  if (typeof valor === "string") {
    return valor.toUpperCase();
  }
  return valor.toFixed(2);
}
```

## Configuração Básica

Crie um `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  }
}
```

## Boas Práticas

1. ✅ Use `strict: true` no tsconfig
2. ✅ Prefira interfaces para objetos públicos
3. ✅ Evite `any` sempre que possível
4. ✅ Use tipos de união em vez de enums quando apropriado
5. ✅ Documente tipos complexos com comentários

## Conclusão

TypeScript melhora significativamente a qualidade do código JavaScript. Com prática, você desenvolverá aplicações mais robustas e mantíveis.

**Dica**: Comece convertendo um projeto pequeno e vá aprendendo gradualmente!
