# React Course

My React practice lab. Each topic follows the same cycle:

**Learn → Small exercise → Review → Apply to the Expense Tracker**

The exercises live here. The concepts are then applied in my main project, the **Expense Tracker** (separate repo).

> **Status:** Phase 1 of my full-stack journey (React), in progress.

# Full-Stack Roadmap

- [x] HTML
- [x] CSS
- [x] Git and GitHub
- [x] JavaScript
- [ ] **React** (in progress)
- [ ] Node.js + Express
- [ ] PostgreSQL
- [ ] Authentication + Authorization
- [ ] Validation + Security
- [ ] Deployment
- [ ] Expense Tracker (full-stack), then a Real Estate application

## React Topics

| #   | Topic                                     | Level             | Status |
| --- | ----------------------------------------- | ----------------- | ------ |
| 1   | Components + JSX                          | Essential         | Done   |
| 2   | Props                                     | Essential         | Done   |
| 3   | State (`useState`)                        | Essential         | Done   |
| 4   | Events                                    | Essential         | Done   |
| 5   | Forms + controlled inputs                 | Essential         | Done   |
| 6   | Lists + keys                              | Essential         | Done   |
| 7   | Conditional rendering                     | Essential         | Done   |
| 8   | Lifting state up + component organization | Essential         | Done   |
| 9   | `useEffect`                               | Essential         | Done   |
| 10  | Data fetching + loading/error states      | Essential         | Done   |
| 11  | React Router                              | Essential         | Done   |
| 12  | `useRef`, derived state                   | Useful            |        |
| 13  | Custom hooks                              | Useful            |        |
| 14  | Context API                               | Useful            |        |
| 15  | `useReducer`, `useMemo`, `useCallback`    | Advanced/Optional |        |

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

## Project Structure

```
react-course/
└── src/
    ├── 01-components-jsx/
    │   └── practice/
    │       └── ProfileCard.jsx   # Lessons 1 and 2 exercise
    ├── App.jsx                   # Renders the exercise I'm working on
    └── main.jsx                  # Entry point
```

Each topic gets its own numbered folder. `App.jsx` imports whichever exercise I'm currently practicing.

# Notes

# 1. Components + JSX

- A component is a function that returns JSX. Its name **must start with a capital letter**, because React uses the first letter to tell components (`<ProfileCard />`) from HTML tags (`<div>`).
- Use components **like tags**, never like function calls: `<ProfileCard />`, not `ProfileCard()`.
- JSX rules:
  - One root element (or a fragment `<>...</>`).
  - `className` instead of `class`.
  - Close every tag.
  - `{}` runs a JavaScript **expression**.
- Names in `export default`, `import`, and the JSX tag must match exactly (JavaScript is case-sensitive).
- Calling a method needs parentheses: `{name.toUpperCase()}`, not `{name.toUpperCase}`.

```jsx
// A component: capital letter, returns JSX
function ProfileCard() {
  const name = 'Abdi';

  return (
    <div className="card">
      {/* {} inserts a JavaScript expression */}
      <h2>Name: {name.toUpperCase()}</h2>
    </div>
  );
}

export default ProfileCard;
```

# 2. Props

- Props pass data from parent to child. They are **read-only**, and data flows one way (parent to child).
- Destructure props in the parameter list: `function ProfileCard({ name, age, job, city })`.
- Passing props: **strings use quotes, everything else uses `{}`**.
- `{}` runs JavaScript, so `date={2026-01-10}` is subtraction (it gives 2015). Write dates as strings: `date="2026-01-10"`.
- A prop's type matters when you calculate: `"20" + "20"` is `"2020"`, but `20 + 20` is `40`.
- A missing prop is `undefined`. Calling a method on it (`name.toUpperCase()`) crashes the whole page. The browser console (**F12**) shows the error.

```jsx
// Child: receives props
function ProfileCard({ name, age, job, city }) {
  return (
    <div className="card">
      <h2>Name: {name.toUpperCase()}</h2>
      <p>Age: {age}</p>
      <p>Job: {job}</p>
      <p>City: {city}</p>
    </div>
  );
}

// Parent: passes props (quotes for strings, {} for numbers)
<ProfileCard name="Abdi" age={20} job="Developer" city="London" />;
```

### Applied in the Expense Tracker

| Concept          | Where it was applied                                             |
| ---------------- | ---------------------------------------------------------------- |
| Components + JSX | `App` and `ExpenseItem` components                               |
| Props            | `ExpenseItem` receives `title`, `amount`, `category`, and `date` |

### Debugging Habits I'm Building

- When the page goes blank, open the browser console (**F12 → Console**) first.
- Read the error message before changing code.
- Check that names match exactly: file name, `export`, `import`, and tag.

# 4. Events

An event is something the user does (click, typing, hovering). In React you attach a handler by passing a function to an event prop on an element.
Event props are camelCase (onClick, not onclick) and take a function, not a string.

| Prop           | Fires when                      | Useful data                                |
| -------------- | ------------------------------- | ------------------------------------------ |
| `onClick`      | An element is clicked           | `event.target.textContent`                 |
| `onChange`     | An input's value changes        | `event.target.value` — all the text so far |
| `onKeyDown`    | A key is pressed                | `event.key` — which key                    |
| `onMouseEnter` | The mouse moves onto an element | —                                          |
| `onMouseLeave` | The mouse moves off an element  | —                                          |

- React calls your handler for you and passes it an event object. Add a parameter (event or e) to receive it.
- Never call the handler yourself in JSX: onClick={handleClick}, not onClick={handleClick()}.
- Events and props go on the existing element. They are attributes, not new elements, so the one-root-element rule isn't affected.

  ## Handlers that set a fixed value

Some events record a fact, so the handler sets a fixed value instead of flipping the old one:

```javascript
const [isHovered, setIsHovered] = useState(false);

// Entering always means "hovered", whatever the old value was
function handleMouseEnter() {
  setIsHovered(true);
}

// Leaving always means "not hovered"
function handleMouseLeave() {
  setIsHovered(false);
}

// The JSX shows different things depending on state

<div onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
  {isHovered ? 'Hovered' : 'Not hovered'}
</div>;
```

- Use !value to flip only for real toggles (like a Paid/Unpaid button).
- Don't edit the page by hand (innerHTML) or store results on the event object. Change state, and the JSX shows the result.
- style takes an object, so it uses double braces: style={{ backgroundColor: "lightgray" }}. CSS names are camelCase.

# Inputs keep their own text

A plain <input> stores what you type itself, which is why the text appears even though no state was set. onChange only listens to it. Making React own that text is called a controlled input (next lesson).

# Naming habits

Name handlers after their event: handleKeyDown, handleChange, handleMouseEnter.

State and setter names should match: isHovered and setIsHovered.

# 5. Forms + Controlled Inputs

## Controlled inputs

- A plain <input> keeps its own text (the browser owns it). A controlled input is one where React state owns the text.

- Two props always go together: value (what to display, from state) and onChange (updates the state).

```javascript
const [name, setName] = useState('');

function handleNameChange(event) {
  // event.target.value is the text currently in the box
  setName(event.target.value);
}

<input value={name} onChange={handleNameChange} placeholder="Name" />;
```

- Flow on every keystroke: type → onChange runs → setter updates state → React redraws → the input shows the new value.

- value without onChange makes the input stuck (React forces it back to the state value, and warns in the console).

- Because React knows the text, you can use it anywhere (live previews, character counts like name.length).

- Start text state as "" (not undefined) so the input is controlled from the first render.

## Input values are always strings

1. event.target.value is always a string, even for type="number". So amount + 1 with "5" gives "51", not 6.

2. Convert when you calculate or save: Number(amount). For display, the string is fine.

3. type="date" gives a string in YYYY-MM-DD format, the same format used for dates in the data.

## Select (dropdown)

select - is controlled the same way, with value and onChange. It shows the option whose value matches the state, so an empty first option (value="") is selected when the state is "".

```javascript
<select value={category} onChange={handleCategoryChange}>
  <option value="">Choose a category</option>
  <option value="Food">Food</option>
</select>
```

## Submitting a form

- Use a

```javascript
  <form onSubmit={handleSubmit}> with a <button type="submit">
```

Pressing Enter in an input submits it too.

- By default the browser reloads the page on submit, which wipes all React state. Call event.preventDefault() first in the handler.

- Gather the state into one object, converting types where needed:

```javascript
    function handleSubmit(event) {
      event.preventDefault();

      const newExpense = {
        title: title,
        amount: Number(amount),
        category: category,
        date: date,
      };
      console.log(newExpense);

      //
```

- Submitting doesn't change state by itself. The boxes keep their text until you reset the state.

## Habits

- One state variable and one handler per field, with the handler named after its event (handleTitleChange).

- State and setter names match (category and setCategory).

# 6. Lists + Keys

### Rendering a list with .map()

- .map() turns an array of data into an array of JSX elements, and React displays them.
- The arrow function must return the JSX. (item) => ( ... ) with parentheses returns what's inside.
- React can't display an object directly ("Objects are not valid as a React child"). Reach inside it: {product.name}, {product.price}.
- Attributes on built-in HTML elements (like <li>) don't become props. Only attributes on your own components do.

```javascript
{
  products.map((product) => (
    <li key={product.id}>
      {product.name}: ${product.price}
    </li>
  ));
}
```

## Keys

- Every element returned from .map() needs a key, on the outermost element.
- A key must be unique among its siblings and stable: use an id from the data, not the array index.
- An index is a position, and positions shift when items are added, removed, or reordered, so state can end up attached to the wrong item. An id identifies the item itself.
- Duplicate keys cause a console warning, and deleting by id would remove every item sharing it.

### State arrays: never change them directly

- State arrays are replaced with a new array, never changed in place.

```javascript
const [products, setProducts] = useState([
  { id: 1, name: 'Bread', price: 10 },
  { id: 2, name: 'Milk', price: 20 },
]);

// Remove: .filter() keeps every product whose id is NOT the one removed
function handleRemove(id) {
  setProducts(products.filter((product) => product.id !== id));
}

// Add: spread copies the old items into a new array, plus the new one.
// Never use products.push(...), which changes the old array.
function handleAdd() {
  const newProduct = { id: Date.now(), name: name, price: Number(price) };
  setProducts([...products, newProduct]);
}
```

- A button that needs to pass a value needs an arrow function: onClick={() => handleRemove(product.id)}. Without it, handleRemove would run during rendering.
- Convert input strings to numbers when building the object (Number(price)), or calculations will join text instead of adding.
- Date.now() gives a unique id for new items for now (a database will generate ids later).

### Derived values don't need state

If a value can be calculated from state, calculate it in the component body. It's recomputed on every render, so it can't get out of sync.

```javascript
// scores.reduce((runningTotal, item) => runningTotal + item.value, startingValue)
const totalPrice = products.reduce((sum, product) => sum + product.price, 0);
```

### Why re-rendering makes this work

When a setter runs, React runs the component function again from the top. Every calculation in the body, like totalPrice, runs again with the new state, and the JSX shows the new result.

# 7. Conditional Rendering

Conditional rendering means the JSX changes depending on state or props. React has no special syntax for it: you use plain JavaScript expressions inside {}.

## Three Ways to Render Conditional UI in React

| Method                 | When to Use It                                                           | Example                             |
| ---------------------- | ------------------------------------------------------------------------ | ----------------------------------- |
| **Ternary (`? :`)**    | When there are two possible outcomes.                                    | `{isOpen ? "Hide" : "Show"}`        |
| **Logical AND (`&&`)** | When you want to show something or render nothing.                       | `{isOpen && <ul>...</ul>}`          |
| **Early `return`**     | When a component should return something different based on a condition. | `if (!name) return <p>No name</p>;` |

### Quick Summary

- **Ternary:** Choose between two outcomes.
- **`&&`:** Show something only when a condition is true.
- **Early `return`:** Exit the component early and return different content.

```javascript
// Two outcomes: ternary
{
  messages.length === 0 ? (
    <p>You have no messages</p>
  ) : (
    <p>You have {messages.length} messages</p>
  );
}

// One outcome (show or nothing): &&
{
  isOpen && (
    <ul>
      {messages.map((message) => (
        <li key={message.id}>{message.text}</li>
      ))}
    </ul>
  );
}
```

- {} only accepts expressions, so if statements can't go directly inside JSX. A ternary and && are expressions. An if goes above the return (an early return).
  && is a gate: only what's directly to its right - appears and disappears. Whatever should be hidden (the whole <ul>, with its .map() inside) has to be behind it.
- Use one piece of state to drive everything that depends on it. The isOpen state controls both the button label and whether the list shows.

## The && trap

&& doesn't return true or false. It returns the left side itself when the left side is falsy. React skips false, null, and undefined, but it displays numbers.

```javascript
// BUG: when the array is empty, [].length is 0, and "0" appears on the page
{
  messages.length && <button>Clear all</button>;
}

// SAFE: a comparison always gives a real true or false
{
  messages.length > 0 && <button>Clear all</button>;
}
```

#### Rule: put a comparison on the left of && whenever the left side could be a number.

## Clearing a list

Clearing everything doesn't need .filter() or an id. Give the setter an empty array:

```javascript
function handleClearAll() {
  setMessages([]);
}

// No value to pass, so pass the function itself (no parentheses, no arrow)
<button onClick={handleClearAll}>Clear all</button>;
```

### Habits

- When you rename a function, rename every place that uses it. A leftover old name crashes the page (... is not defined).
- Handlers that toggle a boolean are just setValue(!value), with no if needed.

# Lifting State Up

### The problem

Data flows down in React: a parent passes data to a child through props. A child can't change its parent's state, and two sibling components can't see each other. So how does a form add something to a list that lives somewhere else?

The solution

1. Keep the state in the parent that sits above everything that needs it. Here, both the form (to add) and the list (to show) need notes, so NotesApp owns it.
2. The parent writes the function that changes the state.
3. The parent passes that function down to the child as a prop.
4. The child calls the function with its data when something happens, which sends the data up.

```javascript
// CHILD: receives a function as a prop and calls it with the data
function NoteForm({ onAddNote }) {
  const [text, setText] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    onAddNote(text); // data travels UP
    setText('');
  }
  // ...controlled input and submit button
}

// CHILD: only displays what it's given
function NoteList({ notes }) {
  return (
    <ul>
      {notes.map((note) => (
        <li key={note.id}>{note.text}</li>
      ))}
    </ul>
  );
}

// PARENT: owns the state and the function that changes it
function NotesApp() {
  const [notes, setNotes] = useState([{ id: 1, text: 'First note' }]);

  function handleAddNote(text) {
    const newNote = { id: Date.now(), text: text };
    setNotes([...notes, newNote]);
  }

  return (
    <div>
      {/* the function goes DOWN (no parentheses) */}
      <NoteForm onAddNote={handleAddNote} />
      {/* the data goes DOWN */}
      <NoteList notes={notes} />
    </div>
  );
}
```

#### Up and down follow the component tree

| What                     | From                | To                  | Direction                                                    |
| ------------------------ | ------------------- | ------------------- | ------------------------------------------------------------ |
| `handleAddNote` function | `NotesApp` (parent) | `NoteForm` (child)  | Down — passed as a prop                                      |
| Typed text               | `NoteForm` (child)  | `NotesApp` (parent) | Up — passed as an argument when the child calls the function |
| `notes` array            | `NotesApp` (parent) | `NoteList` (child)  | Down — passed as a prop                                      |

The full path of a new note: typed in NoteForm → onAddNote(text) (up) → handleAddNote runs in NotesApp → setNotes changes the state → NotesApp re-renders → notes is passed down to NoteList. The two siblings never talk to each other directly.

### Rules to remember

- State lives in the lowest component that sits above everything that needs it.
- Only the component that owns state can change it, through its own setter.
- Pass the function without parentheses (onAddNote={handleAddNote}), so the child can call it later. With parentheses, it runs during rendering.
- Prop names that announce an event start with on (onAddNote). The real functions start with handle (handleAddNote).
- Each component keeps its own separate state for its own concerns (the form's text stays in the form).
- The component that owns the list creates the ids, because it's the only one that can see every item.
- Spread works on arrays ([...notes, newNote]) and on objects ({ ...expense }).
- A function is not a component. Never write <handleAddNote />.

# 9. useEffect

### What is it for?

A component's main job is to show things on the screen. Sometimes it also needs to do an extra job outside the screen. These extra jobs are called side effects. Examples:

- Getting data from a server when the page opens.
- Changing the title in the browser tab.
- Starting a timer.

If you write this code directly in the component, it runs again on every redraw. useEffect lets you run it after the screen is drawn, and only when you say.

### How it looks

useEffect takes two things: a function (the code to run) and an array (when to run it).

```javascript
import { useEffect } from 'react';

useEffect(() => {
  document.title = 'Count: ' + count; // the extra job goes INSIDE the function
}, [count]); // the array decides WHEN it runs
```

#### The array decides when it runs

| Dependency Array | When the Code Runs                                                        |
| ---------------- | ------------------------------------------------------------------------- |
| `[]` (empty)     | **One time**, when the component first appears (mounts).                  |
| `[count]`        | When the component first appears, **and again whenever `count` changes**. |
| No array         | **After every render** (rarely what you want).                            |

- "Appears" and "redraws" are different. A component appears once. It can redraw many times (every state change). [] cares only about the first appearance.
- Put every value the effect uses inside the array.
- In development, React runs an effect twice on page load as a safety check. This is normal and does not happen in the finished app.
- Don't put the extra job directly in the component body. Put it inside an effect.
- Show a number, not a whole list, in text: use expenses.length, not expenses (a list of objects turns into [object Object]).

### Cleaning up

Some effects start something that keeps running, like a timer. Return a function from the effect, and React runs it when the component leaves the screen. Think of a tap: the effect turns it on, and the cleanup turns it off.

```javascript
useEffect(() => {
  // Start a timer that runs every 1000 ms (1 second)
  const id = setInterval(() => {
    setSeconds((s) => s + 1); // use this form inside timers
  }, 1000);

  // Cleanup: stop the timer when the component goes away
  return () => {
    clearInterval(id);
  };
}, []);
```

Without the cleanup, the timer keeps running in the background after the component is hidden.

### Reminders

- Inside a timer, use setSeconds((s) => s + 1) so you always add to the latest value.
- A gate such as {showTimer && <Timer />} controls only what is directly to its right.
- A button label should say what clicking will do ("Hide" when the thing is visible).

# 10. Data Fetching, Loading and Error States

### The idea

- Real apps keep their data on a server. The app asks for it with a request to an API (a web address), and the server answers with data, usually in JSON format. In JavaScript we do this with fetch.

- Getting data is a side effect, so it goes inside useEffect with [] (run one time, when the component first appears).

```javascript
useEffect(() => {
  // The function given to useEffect cannot be async,
  // so we write a small async function INSIDE it and call it.
  async function loadUsers() {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const data = await response.json(); // turn the answer into a JS array/object
    setUsers(data); // put it in state so the screen updates
  }

  loadUsers(); // writing the function is not enough, you must CALL it
}, []);
```

**await** means "wait here until the answer arrives". The users state starts as an empty array [] so .map() works from the first moment.

### Why [] and not no array

With no array, the effect runs after every redraw. The data arrives, setUsers changes state, the component redraws, the effect runs again, and so on forever. [] stops that loop.

### Three states of a data page

| State       | Initial Value | Meaning                 |
| ----------- | ------------- | ----------------------- |
| `users`     | `[]`          | The data                |
| `isLoading` | `true`        | Are we still waiting?   |
| `error`     | `null`        | Did something go wrong? |

- isLoading starts true, because when the page opens, the data has not arrived yet.
- Without a loading check, the empty list would flash "No users yet" while the data is on the way. That is a lie to the user.

### Handling errors

```javascript
async function loadUsers() {
  try {
    const response = await fetch('...');

    // fetch does NOT fail on "not found" (404). We check it ourselves.
    if (!response.ok) {
      throw new Error('Could not load users');
    }

    const data = await response.json();
    setUsers(data);
  } catch (err) {
    console.log(err.message); // for the developer
    setError('Could not load users. Please try again.'); // for the user
  }

  // OUTSIDE try and catch, so it runs in both cases
  setIsLoading(false);
}
```

- If something fails in try, the code jumps to catch and skips the rest of try. If setIsLoading(false) was inside try, the user would see "Loading..." forever after a failure.

- catch is plain JavaScript. Don't write JSX there. Save the message with the setter, and show it in the page with {error && <p>{error}</p>}.

- err.message can be different words: your own (from throw new Error(...)), or the browser's (like "Failed to fetch" when the server name does not exist).

- The Vite dev server answers unknown addresses with the main page, so a wrong file name gives Unexpected token '<' ... is not valid JSON. The error handling still works. Show the user one friendly sentence, and keep the technical message in the console.

### Showing the right thing

```javascript
{
  isLoading && <p>Loading...</p>;
}
{
  error && <p>{error}</p>;
}
{
  !isLoading && !error && users.length === 0 && <p>No users yet</p>;
}
{
  !isLoading &&
    !error &&
    users.map((user) => <li key={user.id}>{user.name}</li>);
}
```

## JSON rules

- Names and text in double quotes ("title": "Rice"), numbers without quotes.
- No comma after the last item.
  Files in the public folder are served as they are (/expenses.json).

### Reading is not saving

**fetch** only reads data. State is only memory for the open page, so a new item added from a form disappears when you reload. To save changes for real, you need a backend and a database.

# 11. React Router

### The idea

A normal website loads a new page from the server on every click. In React, a reload would throw away all the state. React Router shows different components for different addresses without reloading the page.

```javascript
npm install react-router-dom

```

### The pieces

| React Router Concept | What It Does                                                                          | Example                                       |
| -------------------- | ------------------------------------------------------------------------------------- | --------------------------------------------- |
| `BrowserRouter`      | Enables routing in your React application. Wrap `<App />` with it once in `main.jsx`. | `<BrowserRouter><App /></BrowserRouter>`      |
| `Routes` and `Route` | Define which component should display for a particular URL.                           | `<Route path="/about" element={<About />} />` |
| `Link`               | Navigates between pages without reloading the browser. Use it instead of `<a>`.       | `<Link to="/about">About</Link>`              |
| `useParams`          | Reads dynamic values (parameters) from the URL.                                       | `const { id } = useParams();`                 |

```javascript
// main.jsx: turn routing on for the whole app
<BrowserRouter>
<App />
</BrowserRouter>

// App.jsx

<nav>
  <Link to="/">Home</Link> | <Link to="/about">About</Link>
</nav>

<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<About />} />
  {/* * matches any address that nothing else matched */}
  <Route path="*" element={<NotFound />} />
</Routes>
```

- Things outside <Routes> (like the nav or the heading) show on every page.
- Routes picks the best matching route. The \* route always loses to a real match, wherever you write it. Writing it last is a good habit for readability.

### Pages that change with the address

A colon makes a placeholder. One route handles /products/1, /products/2, and so on.

```javascript
<Route path="/products/:id" element={<ProductDetail />} />
```

```javascript
function ProductDetail() {
  const params = useParams(); // for /products/2, params is { id: "2" }

  // The value from the address is ALWAYS a string. Convert it to match a number id.
  const product = products.find((p) => p.id === Number(params.id));

  // Not found? Stop here and show a message. Without this, product.name crashes.
  if (!product) {
    return <p>Product not found</p>;
  }

  return <h2>{product.name}</h2>;
}
```

### Links to those pages

```javascript
// Build the address from a variable, so it goes in { }
<Link to={'/products/' + product.id}>{product.name}</Link>
```

- **key** is only for React, and a component cannot read it. To use the id inside a child, send it as a normal prop too (id={expense.id}).
- In the child, id is its own variable (not expense.id). Build the address with "/expenses/" + id.

## Loading before "not found"

When the page is opened by typing an address, the data has not arrived yet, so the list is empty and .find() gives undefined. "Not found" would flash even though the item exists. Check loading first:

```javascript
if (isLoading) return <p>Loading...</p>;
if (!expense) return <p>Expense not found</p>;
```

### Where the state lives

- Keep the state in App, which stays on the screen. A route's content is removed when you leave it, and its state is lost with it.
- Pass what a page needs down as props: <ExpenseDetail expenses={expenses} isLoading={isLoading} />. The prop name must match what the component expects.
- Clicking a Link does not reload the page, so the state stays (a new item is still there).
- Typing an address in the browser bar does reload the page, so the state is wiped and the data is fetched again.
- Give the user a way back: <Link to="/">Back to all expenses</Link>, also on the "not found" page.
