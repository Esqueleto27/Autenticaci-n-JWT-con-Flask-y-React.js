# PROMPT: Construir proyecto de autenticación JWT con Flask + React + Bootstrap

## Tu tarea
Construye un proyecto completo de autenticación JWT usando el boilerplate de 4Geeks Academy (`https://github.com/4GeeksAcademy/react-flask-hello`). El proyecto ya tiene la estructura base; tú debes implementar toda la lógica de autenticación.

---

## Stack tecnológico
- **Backend:** Python, Flask, Flask-JWT-Extended, SQLAlchemy, Flask-Migrate
- **Frontend:** React.js (con React Router DOM), Bootstrap 5, sessionStorage API
- **Base de datos:** SQLite (ya configurada en el boilerplate)

---

## Lo que debes implementar

### BACKEND (`/src/api/`)

#### 1. Modelo de Usuario (`models.py`)
Agrega un modelo `User` con:
- `id` (Integer, primary key)
- `email` (String, unique, not null)
- `password` (String, not null) — guardar como hash con `werkzeug.security`
- `is_active` (Boolean, default True)
- Método `serialize()` que devuelve dict sin la contraseña

#### 2. Rutas de autenticación (`routes.py`)

**POST `/api/signup`**
- Recibe `{ email, password }` en el body JSON
- Valida que email y password no estén vacíos
- Verifica que el email no esté ya registrado
- Hashea el password con `generate_password_hash`
- Crea y guarda el usuario en la base de datos
- Retorna `{ "msg": "User created successfully" }` con status 201
- En caso de error retorna `{ "msg": "descripción del error" }` con status 400

**POST `/api/login`**
- Recibe `{ email, password }` en el body JSON
- Busca el usuario por email
- Verifica el password con `check_password_hash`
- Si es válido, genera un JWT con `create_access_token(identity=str(user.id))`
- Retorna `{ "access_token": "<token>" }` con status 200
- Si falla retorna `{ "msg": "Bad email or password" }` con status 401

**GET `/api/private`**
- Decorador `@jwt_required()`
- Obtiene el usuario actual con `get_jwt_identity()`
- Retorna `{ "msg": "You are logged in", "user": user.serialize() }` con status 200

#### 3. Configuración (`app.py` o `config.py`)
Asegúrate de tener:
```python
app.config["JWT_SECRET_KEY"] = "super-secret-key-change-in-production"
from flask_jwt_extended import JWTManager
jwt = JWTManager(app)
```

---

### FRONTEND (`/src/front/`)

#### Estructura de archivos a crear/modificar:
```
src/front/
├── js/
│   ├── store.js          (flux store)
│   ├── layout.js         (ya existe - agregar rutas)
│   ├── views/
│   │   ├── Signup.jsx     (CREAR)
│   │   ├── Login.jsx      (CREAR)
│   │   └── Private.jsx    (CREAR)
│   └── component/
│       └── Navbar.jsx     (MODIFICAR - agregar botón logout)
```

#### 4. Rutas en `layout.js`
Agrega estas rutas al router:
```jsx
<Route path="/signup" element={<Signup />} />
<Route path="/login" element={<Login />} />
<Route path="/private" element={<Private />} />
```

#### 5. Componente `Signup.jsx`
- Formulario Bootstrap con campos `email` y `password`
- Estado con `useState` para email, password y mensaje de error
- `handleSubmit` hace POST a `/api/signup`
- Si respuesta ok → redirige a `/login` con `useNavigate`
- Si error → muestra mensaje de error en pantalla
- Link a `/login` para usuarios que ya tienen cuenta
- Diseño centrado con tarjeta Bootstrap (`card`)

#### 6. Componente `Login.jsx`
- Formulario Bootstrap con campos `email` y `password`
- `handleSubmit` hace POST a `/api/login`
- Si respuesta ok → guarda el token: `sessionStorage.setItem("token", data.access_token)`
- Luego redirige a `/private` con `useNavigate`
- Si error → muestra alerta Bootstrap con el mensaje de error
- Link a `/signup` para usuarios nuevos
- Diseño centrado con tarjeta Bootstrap (`card`)

#### 7. Componente `Private.jsx`
- En `useEffect` al montar el componente:
  - Lee el token: `const token = sessionStorage.getItem("token")`
  - Si no hay token → redirige a `/login` inmediatamente
  - Si hay token → hace GET a `/api/private` con header `Authorization: Bearer <token>`
  - Si la respuesta es 401/403 → elimina el token y redirige a `/login`
  - Si ok → guarda los datos del usuario en estado y los muestra
- Muestra tarjeta Bootstrap con mensaje de bienvenida y datos del usuario
- Botón "Cerrar Sesión" que llama a `handleLogout`

#### 8. Navbar (`Navbar.jsx`)
- Agrega botón/link "Cerrar Sesión" que:
  - Ejecuta `sessionStorage.removeItem("token")`
  - Redirige a `/login`
  - Solo se muestra si hay token en sessionStorage

---

## Detalles de implementación importantes

### Fetch helper (puedes crear `src/front/js/utils.js`)
```js
export const fetchWithAuth = (url, options = {}) => {
  const token = sessionStorage.getItem("token");
  return fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });
};
```

### Manejo de errores en fetch
Siempre verificar `response.ok` antes de parsear JSON. Si no es ok, leer el mensaje de error del body y mostrarlo al usuario.

### sessionStorage vs localStorage
Usar **sessionStorage** (no localStorage). Los datos se borran al cerrar el navegador/pestaña.

### Bootstrap
- Usar clases de Bootstrap 5 para todos los estilos
- Formularios: `form-control`, `form-label`, `btn btn-primary`
- Alertas: `alert alert-danger` para errores, `alert alert-success` para éxito
- Layout: `container`, `row`, `col`, `card`, `card-body`
- Navbar: `navbar navbar-expand-lg`

---

## Flujo completo esperado

```
/signup → llena form → POST /api/signup → redirige a /login
/login  → llena form → POST /api/login  → guarda token → redirige a /private
/private → verifica token → GET /api/private → muestra contenido privado
navbar  → botón logout → borra token → redirige a /login
```

---

## Comandos para correr el proyecto (ya definidos en el boilerplate)
```bash
# Backend
pipenv install
pipenv run flask db init
pipenv run flask db migrate
pipenv run flask db upgrade
pipenv run flask run

# Frontend (en otra terminal)
npm install
npm run start
```

---

## Entrega esperada
Dame el código completo de **cada archivo** que necesite ser creado o modificado, con el path exacto al inicio de cada bloque de código. Incluye todos los imports necesarios. El proyecto debe funcionar end-to-end sin modificaciones adicionales.
