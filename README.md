# Context API - Estado Global de Usuario

## Instrucciones para ejecutar

```bash
npm install
npm run dev
```

Abre `http://localhost:5173` en el navegador.

---

## Estructura del proyecto

```
src/
  context/
    UserContext.jsx       # Contexto, UserProvider, estado global
  hooks/
    useUser.js            # Custom hook con validación de contexto
  components/
    Navbar.jsx
    LoginButton.jsx
    LogoutButton.jsx
    UserProfile.jsx
    RoleContent.jsx
    ProtectedView.jsx
  App.jsx
  main.jsx
  index.css
```

---

## Cómo está implementado el contexto

`UserContext.jsx` exporta:
- `UserContext` — el objeto de contexto creado con `createContext(null)`.
- `UserProvider` — componente que envuelve la app y expone `user`, `login`, `logout`, `isLoading`, `error`, `isAuthenticated` a través del `value` del `Provider`.

El estado inicial de `user` se inicializa leyendo `localStorage` directamente en el `useState` (función inicializadora), lo que resuelve la persistencia sin efectos adicionales al primer render.

La función `login` es asíncrona, simula una latencia de 1200ms con `setTimeout` y tiene validación de campos antes de mutar el estado.

---

## Cómo los componentes consumen el estado global

Todos los componentes consumen el contexto a través del hook personalizado `useUser`:

```js
const { user, login, logout, isLoading, error, isAuthenticated } = useUser();
```

`useUser` internamente llama `useContext(UserContext)` y lanza un error explícito si se usa fuera de `UserProvider`. Ningún componente recibe props de estado — todo viene del contexto.

---

## Funcionalidades extras implementadas

1. **Persistencia en localStorage** — al hacer login se guarda en `localStorage`, se recupera en la inicialización del estado, se elimina en logout.
2. **Custom hook `useUser`** — con validación que lanza error si se usa fuera del proveedor.
3. **Manejo de roles** — `admin`, `student`, `guest` con contenido diferenciado en `RoleContent`.
4. **Simulación de estado de carga** — `isLoading` activo durante el login asíncrono, con barra de progreso en UI.
5. **Manejo de errores** — validación de nombre, email y rol; fallo aleatorio simulado (~10%).
6. **Separación por módulos** — estructura `context/`, `hooks/`, `components/`.
7. **Protección básica de vistas** — `ProtectedView` bloquea el contenido si no hay usuario autenticado.

---

## Preguntas técnicas obligatorias

### 1. ¿Qué problema resuelve Context API en React?

Resuelve el **prop drilling**: el problema de tener que pasar props manualmente a través de múltiples niveles del árbol de componentes solo para que un componente profundo acceda a un dato. Con Context API, ese dato se declara una vez en un proveedor y cualquier componente descendiente lo consume directamente, sin intermediarios.

---

### 2. ¿Cuándo usarías Context API y cuándo no?

**Buenas opciones para Context API:**
- **Datos de sesión o usuario autenticado**: son relevantes en múltiples partes de la app (navbar, rutas protegidas, perfiles) y cambian pocas veces.
- **Preferencias de UI globales**: tema (dark/light), idioma, configuraciones que afectan toda la interfaz y no cambian con alta frecuencia.

**Caso donde Context API no es la mejor herramienta:**
- Estado que cambia con alta frecuencia y es consumido por muchos componentes (ej: posición del cursor, valor de un input en tiempo real, datos de un juego que se actualizan 60 veces por segundo). Cada cambio de valor en el contexto re-renderiza todos los consumidores. En esos casos, una solución con `useSyncExternalStore`, Zustand o una arquitectura de suscripciones selectivas es más eficiente.

---

### 3. ¿Qué hace el componente Provider dentro de Context API?

`Provider` es el componente que establece el valor del contexto para todo el subárbol que envuelve. Recibe una prop `value` con los datos y funciones a compartir. Cualquier componente descendiente que llame `useContext` con ese contexto obtendrá ese `value`. Cuando `value` cambia, React notifica a todos los consumidores y los re-renderiza.

```jsx
<UserContext.Provider value={{ user, login, logout }}>
  {children}
</UserContext.Provider>
```

Sin el `Provider`, `useContext` devuelve el valor por defecto con el que se creó el contexto (`createContext(null)` → devuelve `null`).

---

### 4. ¿Para qué sirve useContext?

`useContext` es el hook que permite a un componente funcional **suscribirse** a un contexto y leer su valor actual. Recibe el objeto de contexto (no el Provider ni el Consumer) y devuelve el `value` del `Provider` más cercano en el árbol.

```js
const { user } = useContext(UserContext);
```

Cuando el `value` del `Provider` cambia, React re-renderiza automáticamente el componente que llamó `useContext`. Es la alternativa declarativa y directa al patrón `Context.Consumer`.

---

### 5. ¿Qué riesgos tiene usar Context API para manejar estados que cambian constantemente?

El riesgo principal es el **re-render innecesario masivo**. Cuando el `value` del `Provider` cambia (aunque sea una pequeña parte), React re-renderiza **todos** los componentes que consumen ese contexto, sin importar si el dato específico que les importa cambió o no.

Ejemplo: si un contexto expone `{ user, count }` y `count` se incrementa cada segundo, todos los componentes que consumen ese contexto (incluso los que solo usan `user`) se re-renderizan cada segundo.

Mitigaciones dentro de Context API:
- Separar contextos por frecuencia de cambio (no mezclar datos estables con datos volátiles).
- Usar `useMemo` en el `value` del `Provider` para evitar referencias nuevas innecesarias.
- Envolver componentes consumidores en `React.memo`.

Para estados de alta frecuencia, la solución correcta es una librería con suscripciones selectivas (Zustand, Jotai) o `useSyncExternalStore`.

---

### 6. ¿Por qué puede ser útil crear un custom hook como useUser?

Tres razones concretas:

**Legibilidad**: el componente importa `useUser` en lugar de importar `useContext` + `UserContext` juntos. La intención es explícita.

**Reutilización**: la lógica de acceso al contexto está centralizada. Si el contexto cambia internamente, solo se actualiza el hook, no todos los componentes consumidores.

**Validación del uso correcto**: el hook puede verificar que el contexto no sea `null` (lo que indica que se está usando fuera del `Provider`) y lanzar un error descriptivo en desarrollo, evitando bugs silenciosos:

```js
if (!ctx) throw new Error('useUser debe usarse dentro de un UserProvider');
```

---

### 7. ¿Qué diferencia hay entre estado local y estado global?

**Estado local** vive en un componente específico con `useState` o `useReducer`. Solo ese componente (y sus hijos por props) lo conocen. Se destruye cuando el componente se desmonta.

**Estado global** (Context, Zustand, etc.) vive fuera del árbol de componentes o en un proveedor de alto nivel. Cualquier componente de la app puede accederlo sin recibir props.

**Ejemplo concreto:**
- `useState` para controlar si un acordeón está abierto o cerrado — solo le importa a ese componente, no tiene sentido exponerlo globalmente.
- Context para el usuario autenticado — la navbar, las rutas protegidas, el perfil y cualquier componente futuro lo necesitan. Pasarlo por props desde el root sería prop drilling innecesario.

La regla es simple: si solo un componente (o su subtree directo) necesita el dato, es estado local. Si múltiples partes no relacionadas de la app lo necesitan, es estado global.
