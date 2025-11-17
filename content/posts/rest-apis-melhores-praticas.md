---
title: "REST APIs: Princípios e Melhores Práticas"
date: "2025-10-20"
excerpt: "Aprenda a projetar APIs RESTful robustas, escaláveis e fáceis de usar seguindo princípios e padrões da indústria."
author: "Bruno Oliveira"
tags: ["API", "REST", "Backend", "Web Development"]
coverImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop"
---

# REST APIs: Princípios e Melhores Práticas

REST (Representational State Transfer) é o padrão mais popular para construir APIs web. Vamos explorar como criar APIs RESTful de qualidade.

## O que é REST?

REST é um estilo arquitetural que define um conjunto de restrições para criar web services. APIs REST usam HTTP e são:

- **Stateless**: Cada requisição é independente
- **Cliente-Servidor**: Separação clara de responsabilidades
- **Cacheable**: Respostas podem ser cacheadas
- **Interface Uniforme**: Padrões consistentes

## Princípios Fundamentais

### 1. Recursos e URIs

Recursos são substantivos, não verbos:

```
✅ Bom
GET    /users          # Lista usuários
GET    /users/123      # Busca usuário específico
POST   /users          # Cria usuário
PUT    /users/123      # Atualiza usuário
DELETE /users/123      # Deleta usuário

❌ Ruim
GET    /getUsers
POST   /createUser
GET    /deleteUser?id=123
```

### 2. Métodos HTTP

Use os verbos HTTP corretos:

- **GET**: Buscar dados (idempotente)
- **POST**: Criar recurso
- **PUT**: Atualizar recurso completo
- **PATCH**: Atualizar parcialmente
- **DELETE**: Remover recurso

### 3. Status Codes

Use códigos de status apropriados:

```
2xx - Sucesso
200 OK              # Sucesso geral
201 Created         # Recurso criado
204 No Content      # Sucesso sem corpo

4xx - Erro do Cliente
400 Bad Request     # Dados inválidos
401 Unauthorized    # Não autenticado
403 Forbidden       # Não autorizado
404 Not Found       # Recurso não existe

5xx - Erro do Servidor
500 Internal Error  # Erro do servidor
503 Service Unavailable
```

## Estrutura de Endpoints

### Coleções e Recursos

```
# Coleção
GET /api/posts           # Lista todos os posts

# Recurso específico
GET /api/posts/42        # Busca post #42

# Sub-recursos
GET /api/posts/42/comments        # Comentários do post
GET /api/posts/42/comments/7      # Comentário específico
```

### Versionamento

```
# Versão na URL
GET /api/v1/users
GET /api/v2/users

# Versão no header
GET /api/users
Headers: Accept: application/vnd.api+json;version=2
```

### Query Parameters

```
# Filtragem
GET /api/posts?status=published&author=john

# Paginação
GET /api/posts?page=2&limit=20

# Ordenação
GET /api/posts?sort=-createdAt,title

# Campos específicos
GET /api/posts?fields=title,author,date
```

## Exemplos Práticos

### Node.js + Express

```javascript
const express = require("express");
const app = express();

app.use(express.json());

// GET - Listar todos
app.get("/api/users", async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const users = await User.find()
      .limit(limit)
      .skip((page - 1) * limit);

    res.json({
      data: users,
      page: parseInt(page),
      totalPages: Math.ceil((await User.count()) / limit),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET - Buscar um
app.get("/api/users/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        error: "Usuário não encontrado",
      });
    }

    res.json({ data: user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST - Criar
app.post("/api/users", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();

    res.status(201).json({
      data: user,
      message: "Usuário criado com sucesso",
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// PUT - Atualizar completo
app.put("/api/users/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!user) {
      return res.status(404).json({
        error: "Usuário não encontrado",
      });
    }

    res.json({ data: user });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// PATCH - Atualizar parcial
app.patch("/api/users/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({
        error: "Usuário não encontrado",
      });
    }

    res.json({ data: user });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE - Remover
app.delete("/api/users/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({
        error: "Usuário não encontrado",
      });
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(3000);
```

### Paginação e Filtros

```javascript
app.get("/api/products", async (req, res) => {
  try {
    const {
      page = 1,
      limit = 20,
      sort = "-createdAt",
      category,
      minPrice,
      maxPrice,
    } = req.query;

    // Construir filtros
    const filters = {};
    if (category) filters.category = category;
    if (minPrice) filters.price = { $gte: minPrice };
    if (maxPrice) filters.price = { ...filters.price, $lte: maxPrice };

    // Buscar com filtros e paginação
    const products = await Product.find(filters)
      .sort(sort)
      .limit(limit)
      .skip((page - 1) * limit)
      .select("-__v");

    const total = await Product.countDocuments(filters);

    res.json({
      data: products,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

## Tratamento de Erros

### Middleware de Erro

```javascript
// Classe de erro customizada
class ApiError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}

// Middleware de tratamento
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    error: {
      message: err.message,
      status: statusCode,
      timestamp: new Date().toISOString(),
      path: req.path,
    },
  });
});

// Uso
app.get("/api/users/:id", async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      throw new ApiError(404, "Usuário não encontrado");
    }

    res.json({ data: user });
  } catch (error) {
    next(error);
  }
});
```

## Autenticação e Segurança

### JWT Authentication

```javascript
const jwt = require("jsonwebtoken");

// Middleware de autenticação
const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      error: "Token não fornecido",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: "Token inválido" });
  }
};

// Usar em rotas protegidas
app.get("/api/profile", authenticate, (req, res) => {
  res.json({ data: req.user });
});

// Login
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({
      error: "Credenciais inválidas",
    });
  }

  const token = jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  res.json({ token });
});
```

### Rate Limiting

```javascript
const rateLimit = require("express-rate-limit");

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // Max 100 requests por IP
  message: "Muitas requisições deste IP",
});

app.use("/api/", limiter);
```

## Documentação

Use OpenAPI/Swagger:

```yaml
openapi: 3.0.0
info:
  title: Blog API
  version: 1.0.0
paths:
  /api/posts:
    get:
      summary: Lista posts
      parameters:
        - name: page
          in: query
          schema:
            type: integer
        - name: limit
          in: query
          schema:
            type: integer
      responses:
        200:
          description: Sucesso
          content:
            application/json:
              schema:
                type: object
                properties:
                  data:
                    type: array
                    items:
                      $ref: "#/components/schemas/Post"
```

## Boas Práticas

1. ✅ Use substantivos para recursos, não verbos
2. ✅ Implemente versionamento desde o início
3. ✅ Retorne status codes apropriados
4. ✅ Forneça mensagens de erro claras
5. ✅ Implemente paginação em listas
6. ✅ Use HTTPS em produção
7. ✅ Valide entrada de dados
8. ✅ Implemente rate limiting
9. ✅ Documente sua API
10. ✅ Use JSON como formato padrão

## Conclusão

APIs REST bem projetadas são:

- 📖 Fáceis de entender e usar
- 🔒 Seguras e confiáveis
- ⚡ Performáticas e escaláveis
- 📚 Bem documentadas

Seguindo estas práticas, você criará APIs profissionais e maintíveis!
