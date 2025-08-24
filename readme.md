# Complete React Guide: From Basics to Advanced

## Table of Contents
1. [React Fundamentals](#react-fundamentals)
2. [Components & JSX](#components--jsx)
3. [Props](#props)
4. [State & Hooks](#state--hooks)
5. [Event Handling](#event-handling)
6. [Conditional Rendering](#conditional-rendering)
7. [Lists & Keys](#lists--keys)
8. [Forms](#forms)
9. [Component Lifecycle](#component-lifecycle)
10. [Advanced Hooks](#advanced-hooks)
11. [Context API](#context-api)
12. [Performance Optimization](#performance-optimization)
13. [Real-World Patterns](#real-world-patterns)

---

## React Fundamentals

### What is React?
React is a JavaScript library for building user interfaces, particularly web applications. It uses a component-based architecture where UI is broken down into reusable pieces.

### Key Concepts:
- **Virtual DOM**: React creates a virtual representation of the DOM for efficient updates
- **One-way Data Flow**: Data flows down from parent to child components
- **Declarative**: You describe what the UI should look like, React handles the how

---

## Components & JSX

### Functional Components (Modern Approach)
```jsx
// Simple functional component
function Welcome() {
  return <h1>Hello, World!</h1>;
}

// Arrow function component
const Welcome = () => {
  return <h1>Hello, World!</h1>;
};

// Component with JSX expressions
const UserProfile = () => {
  const userName = "John Doe";
  const isLoggedIn = true;
  
  return (
    <div>
      <h1>Welcome, {userName}!</h1>
      {isLoggedIn && <p>You are logged in</p>}
    </div>
  );
};
```

### JSX Rules:
- Must return single parent element (or Fragment)
- Use `className` instead of `class`
- Use `htmlFor` instead of `for`
- Self-closing tags must end with `/>`
- JavaScript expressions go in curly braces `{}`

### Real-World Example: Navigation Component
```jsx
const Navigation = () => {
  const navItems = ['Home', 'About', 'Services', 'Contact'];
  
  return (
    <nav className="navbar">
      <div className="nav-brand">MyCompany</div>
      <ul className="nav-menu">
        {navItems.map(item => (
          <li key={item} className="nav-item">
            <a href={`/${item.toLowerCase()}`}>{item}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
};
```

---

## Props

### What are Props?
Props (properties) are how you pass data from parent components to child components. They are read-only.

### Basic Props Usage
```jsx
// Child component receiving props
const UserCard = (props) => {
  return (
    <div className="user-card">
      <h2>{props.name}</h2>
      <p>{props.email}</p>
      <p>Age: {props.age}</p>
    </div>
  );
};

// Parent component passing props
const App = () => {
  return (
    <div>
      <UserCard name="John Doe" email="john@example.com" age={25} />
      <UserCard name="Jane Smith" email="jane@example.com" age={30} />
    </div>
  );
};
```

### Props Destructuring (Cleaner Approach)
```jsx
// Destructuring in function parameters
const UserCard = ({ name, email, age, avatar }) => {
  return (
    <div className="user-card">
      <img src={avatar} alt={`${name}'s avatar`} />
      <h2>{name}</h2>
      <p>{email}</p>
      <p>Age: {age}</p>
    </div>
  );
};

// Using with default values
const Button = ({ 
  text = "Click me", 
  variant = "primary", 
  onClick = () => {}, 
  disabled = false 
}) => {
  return (
    <button 
      className={`btn btn-${variant}`}
      onClick={onClick}
      disabled={disabled}
    >
      {text}
    </button>
  );
};
```

### Props Types and Patterns
```jsx
// Passing different types of props
const ProductCard = ({ product, onAddToCart, isInCart }) => {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <Button 
        text={isInCart ? "Remove from Cart" : "Add to Cart"}
        variant={isInCart ? "danger" : "success"}
        onClick={() => onAddToCart(product.id)}
      />
    </div>
  );
};

// Parent passing complex props
const ProductList = () => {
  const [cart, setCart] = useState([]);
  
  const handleAddToCart = (productId) => {
    // Cart logic here
  };
  
  return (
    <div>
      {products.map(product => (
        <ProductCard 
          key={product.id}
          product={product}
          onAddToCart={handleAddToCart}
          isInCart={cart.includes(product.id)}
        />
      ))}
    </div>
  );
};
```

### Children Prop (Special Prop)
```jsx
// Component that wraps other content
const Card = ({ children, title }) => {
  return (
    <div className="card">
      <h2 className="card-title">{title}</h2>
      <div className="card-content">
        {children}
      </div>
    </div>
  );
};

// Usage
const App = () => {
  return (
    <Card title="User Information">
      <p>This content is passed as children</p>
      <UserCard name="John" email="john@example.com" />
    </Card>
  );
};
```

---

## State & Hooks

### useState Hook
State lets components "remember" information over time.

```jsx
import { useState } from 'react';

// Basic counter example
const Counter = () => {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
};

// Multiple state variables
const UserForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ name, email, age });
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="text" 
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />
      <input 
        type="email" 
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <input 
        type="number" 
        value={age}
        onChange={(e) => setAge(e.target.value)}
        placeholder="Age"
      />
      <button type="submit">Submit</button>
    </form>
  );
};
```

### State with Objects and Arrays
```jsx
// Object state
const UserProfile = () => {
  const [user, setUser] = useState({
    name: '',
    email: '',
    preferences: {
      theme: 'light',
      notifications: true
    }
  });
  
  const updateUser = (field, value) => {
    setUser(prevUser => ({
      ...prevUser,
      [field]: value
    }));
  };
  
  const updatePreferences = (pref, value) => {
    setUser(prevUser => ({
      ...prevUser,
      preferences: {
        ...prevUser.preferences,
        [pref]: value
      }
    }));
  };
  
  return (
    <div>
      <input 
        value={user.name}
        onChange={(e) => updateUser('name', e.target.value)}
        placeholder="Name"
      />
      <label>
        <input 
          type="checkbox"
          checked={user.preferences.notifications}
          onChange={(e) => updatePreferences('notifications', e.target.checked)}
        />
        Enable Notifications
      </label>
    </div>
  );
};

// Array state - Todo List
const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  
  const addTodo = () => {
    if (inputValue.trim()) {
      setTodos(prev => [...prev, {
        id: Date.now(),
        text: inputValue,
        completed: false
      }]);
      setInputValue('');
    }
  };
  
  const toggleTodo = (id) => {
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };
  
  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };
  
  return (
    <div>
      <div>
        <input 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Add todo..."
        />
        <button onClick={addTodo}>Add</button>
      </div>
      
      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            <input 
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            <span style={{ 
              textDecoration: todo.completed ? 'line-through' : 'none' 
            }}>
              {todo.text}
            </span>
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};
```

---

## Event Handling

### Basic Event Handling
```jsx
const EventExamples = () => {
  const handleClick = () => {
    alert('Button clicked!');
  };
  
  const handleInputChange = (e) => {
    console.log('Input value:', e.target.value);
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted');
  };
  
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      console.log('Enter key pressed');
    }
  };
  
  return (
    <div>
      <button onClick={handleClick}>Click me</button>
      
      <input 
        onChange={handleInputChange}
        onKeyPress={handleKeyPress}
        placeholder="Type something..."
      />
      
      <form onSubmit={handleSubmit}>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};
```

### Real-World Example: Search Component
```jsx
const SearchComponent = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const handleSearch = async (searchTerm) => {
    if (!searchTerm.trim()) {
      setResults([]);
      return;
    }
    
    setLoading(true);
    try {
      // Simulate API call
      const response = await fetch(`/api/search?q=${searchTerm}`);
      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    
    // Debounce search
    clearTimeout(window.searchTimeout);
    window.searchTimeout = setTimeout(() => {
      handleSearch(value);
    }, 300);
  };
  
  return (
    <div className="search-component">
      <input 
        type="text"
        value={query}
        onChange={handleInputChange}
        placeholder="Search..."
        className="search-input"
      />
      
      {loading && <div>Searching...</div>}
      
      <div className="search-results">
        {results.map(result => (
          <div key={result.id} className="search-result">
            <h3>{result.title}</h3>
            <p>{result.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
```

---

## useEffect Hook

### Basic useEffect
```jsx
import { useState, useEffect } from 'react';

// Effect that runs after every render
const DataFetcher = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // This runs after every render
    console.log('Component rendered');
  });
  
  // Effect that runs only once (component mount)
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/data');
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []); // Empty dependency array = run once
  
  if (loading) return <div>Loading...</div>;
  
  return (
    <div>
      <h2>Data:</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
};
```

### useEffect with Dependencies
```jsx
const UserProfile = ({ userId }) => {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  
  // Effect runs when userId changes
  useEffect(() => {
    if (userId) {
      fetchUser(userId);
      fetchUserPosts(userId);
    }
  }, [userId]);
  
  const fetchUser = async (id) => {
    const response = await fetch(`/api/users/${id}`);
    const userData = await response.json();
    setUser(userData);
  };
  
  const fetchUserPosts = async (id) => {
    const response = await fetch(`/api/users/${id}/posts`);
    const postsData = await response.json();
    setPosts(postsData);
  };
  
  return (
    <div>
      {user && (
        <div>
          <h1>{user.name}</h1>
          <p>{user.email}</p>
        </div>
      )}
      
      <div>
        <h2>Posts:</h2>
        {posts.map(post => (
          <div key={post.id}>
            <h3>{post.title}</h3>
            <p>{post.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
```

### Cleanup with useEffect
```jsx
const Timer = () => {
  const [seconds, setSeconds] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);
    
    // Cleanup function
    return () => {
      clearInterval(interval);
    };
  }, []);
  
  return <div>Timer: {seconds} seconds</div>;
};

// Real-world example: Window resize listener
const WindowSize = () => {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  });
  
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };
    
    window.addEventListener('resize', handleResize);
    
    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  
  return (
    <div>
      Window size: {windowSize.width} x {windowSize.height}
    </div>
  );
};
```

---

## Advanced Hooks

### useReducer Hook
Use when state logic is complex or when next state depends on previous state.

```jsx
import { useReducer } from 'react';

// Reducer function
const counterReducer = (state, action) => {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    case 'RESET':
      return { count: 0 };
    case 'SET':
      return { count: action.payload };
    default:
      return state;
  }
};

const Counter = () => {
  const [state, dispatch] = useReducer(counterReducer, { count: 0 });
  
  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>-</button>
      <button onClick={() => dispatch({ type: 'RESET' })}>Reset</button>
      <button onClick={() => dispatch({ type: 'SET', payload: 100 })}>
        Set to 100
      </button>
    </div>
  );
};

// Complex example: Todo app with useReducer
const todoReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TODO':
      return {
        ...state,
        todos: [...state.todos, {
          id: Date.now(),
          text: action.payload,
          completed: false
        }]
      };
    case 'TOGGLE_TODO':
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload 
            ? { ...todo, completed: !todo.completed }
            : todo
        )
      };
    case 'DELETE_TODO':
      return {
        ...state,
        todos: state.todos.filter(todo => todo.id !== action.payload)
      };
    case 'SET_FILTER':
      return {
        ...state,
        filter: action.payload
      };
    default:
      return state;
  }
};

const TodoApp = () => {
  const [state, dispatch] = useReducer(todoReducer, {
    todos: [],
    filter: 'all'
  });
  
  const [inputValue, setInputValue] = useState('');
  
  const addTodo = () => {
    if (inputValue.trim()) {
      dispatch({ type: 'ADD_TODO', payload: inputValue });
      setInputValue('');
    }
  };
  
  const filteredTodos = state.todos.filter(todo => {
    if (state.filter === 'completed') return todo.completed;
    if (state.filter === 'active') return !todo.completed;
    return true;
  });
  
  return (
    <div>
      <input 
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Add todo..."
      />
      <button onClick={addTodo}>Add</button>
      
      <div>
        <button onClick={() => dispatch({ type: 'SET_FILTER', payload: 'all' })}>
          All
        </button>
        <button onClick={() => dispatch({ type: 'SET_FILTER', payload: 'active' })}>
          Active
        </button>
        <button onClick={() => dispatch({ type: 'SET_FILTER', payload: 'completed' })}>
          Completed
        </button>
      </div>
      
      <ul>
        {filteredTodos.map(todo => (
          <li key={todo.id}>
            <input 
              type="checkbox"
              checked={todo.completed}
              onChange={() => dispatch({ type: 'TOGGLE_TODO', payload: todo.id })}
            />
            {todo.text}
            <button onClick={() => dispatch({ type: 'DELETE_TODO', payload: todo.id })}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
```

### useMemo Hook
Optimize expensive calculations.

```jsx
import { useMemo, useState } from 'react';

const ExpensiveComponent = ({ items, searchTerm }) => {
  // Expensive calculation that should only run when dependencies change
  const filteredAndSortedItems = useMemo(() => {
    console.log('Calculating filtered items...');
    
    return items
      .filter(item => 
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [items, searchTerm]);
  
  return (
    <div>
      <h2>Filtered Items ({filteredAndSortedItems.length})</h2>
      {filteredAndSortedItems.map(item => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  );
};

// Real-world example: Shopping cart calculations
const ShoppingCart = ({ items }) => {
  const [discountCode, setDiscountCode] = useState('');
  
  const cartSummary = useMemo(() => {
    const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08;
    
    let discount = 0;
    if (discountCode === 'SAVE10') discount = subtotal * 0.1;
    if (discountCode === 'SAVE20') discount = subtotal * 0.2;
    
    const total = subtotal + tax - discount;
    
    return { subtotal, tax, discount, total };
  }, [items, discountCode]);
  
  return (
    <div>
      <div>Subtotal: ${cartSummary.subtotal.toFixed(2)}</div>
      <div>Tax: ${cartSummary.tax.toFixed(2)}</div>
      <div>Discount: ${cartSummary.discount.toFixed(2)}</div>
      <div>Total: ${cartSummary.total.toFixed(2)}</div>
      
      <input 
        value={discountCode}
        onChange={(e) => setDiscountCode(e.target.value)}
        placeholder="Discount code"
      />
    </div>
  );
};
```

### useCallback Hook
Optimize function references to prevent unnecessary re-renders.

```jsx
import { useCallback, useState, memo } from 'react';

// Child component that should only re-render when necessary
const ExpensiveChild = memo(({ onButtonClick, data }) => {
  console.log('ExpensiveChild rendered');
  
  return (
    <div>
      <p>Data: {data}</p>
      <button onClick={onButtonClick}>Click me</button>
    </div>
  );
});

const Parent = () => {
  const [count, setCount] = useState(0);
  const [data, setData] = useState('initial');
  
  // Without useCallback, this function is recreated on every render
  const handleButtonClick = useCallback(() => {
    console.log('Button clicked!');
    // Some expensive operation
  }, []); // Empty dependency array means function never changes
  
  // Function that depends on state
  const handleDataUpdate = useCallback((newData) => {
    setData(newData);
  }, []);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>Increment Count</button>
      
      {/* This child will only re-render when data changes, not when count changes */}
      <ExpensiveChild 
        onButtonClick={handleButtonClick}
        data={data}
      />
    </div>
  );
};
```

### useRef Hook
Access DOM elements or persist values across renders without causing re-renders.

```jsx
import { useRef, useEffect, useState } from 'react';

const RefExamples = () => {
  const inputRef = useRef(null);
  const countRef = useRef(0);
  const [, forceUpdate] = useState({});
  
  useEffect(() => {
    // Focus input on mount
    inputRef.current.focus();
  }, []);
  
  const focusInput = () => {
    inputRef.current.focus();
  };
  
  const incrementWithoutRerender = () => {
    countRef.current += 1;
    console.log('Count:', countRef.current);
    // This won't cause a re-render
  };
  
  const showCountAndForceUpdate = () => {
    alert(`Count: ${countRef.current}`);
    forceUpdate({}); // Force re-render to see the count
  };
  
  return (
    <div>
      <input ref={inputRef} placeholder="This input will be focused" />
      <button onClick={focusInput}>Focus Input</button>
      
      <div>
        <p>Count (no re-render): {countRef.current}</p>
        <button onClick={incrementWithoutRerender}>
          Increment Without Re-render
        </button>
        <button onClick={showCountAndForceUpdate}>
          Show Count and Force Update
        </button>
      </div>
    </div>
  );
};

// Real-world example: Previous value tracking
const usePrevious = (value) => {
  const ref = useRef();
  
  useEffect(() => {
    ref.current = value;
  }, [value]);
  
  return ref.current;
};

const ValueTracker = () => {
  const [count, setCount] = useState(0);
  const previousCount = usePrevious(count);
  
  return (
    <div>
      <p>Current: {count}</p>
      <p>Previous: {previousCount}</p>
      <button onClick={() => setCount(c => c + 1)}>Increment</button>
    </div>
  );
};
```

---

## Context API

### Creating and Using Context
Context provides a way to pass data through the component tree without having to pass props down manually at every level.

```jsx
import { createContext, useContext, useState } from 'react';

// 1. Create Context
const ThemeContext = createContext();
const UserContext = createContext();

// 2. Create Provider Components
const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };
  
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  
  const login = (userData) => {
    setUser(userData);
  };
  
  const logout = () => {
    setUser(null);
  };
  
  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};

// 3. Create Custom Hooks for Easy Access
const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
};

// 4. Components Using Context
const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useUser();
  
  return (
    <header className={`header header-${theme}`}>
      <h1>My App</h1>
      
      <div>
        <button onClick={toggleTheme}>
          Switch to {theme === 'light' ? 'dark' : 'light'} theme
        </button>
        
        {user ? (
          <div>
            <span>Welcome, {user.name}!</span>
            <button onClick={logout}>Logout</button>
          </div>
        ) : (
          <span>Please log in</span>
        )}
      </div>
    </header>
  );
};

const LoginForm = () => {
  const { login } = useUser();
  const [name, setName] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      login({ name, id: Date.now() });
      setName('');
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input 
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />
      <button type="submit">Login</button>
    </form>
  );
};

const Profile = () => {
  const { user } = useUser();
  const { theme } = useTheme();
  
  if (!user) return <LoginForm />;
  
  return (
    <div className={`profile profile-${theme}`}>
      <h2>User Profile</h2>
      <p>Name: {user.name}</p>
      <p>ID: {user.id}</p>
      <p>Theme: {theme}</p>
    </div>
  );
};

// 5. App with Multiple Providers
const App = () => {
  return (
    <ThemeProvider>
      <UserProvider>
        <div className="app">
          <Header />
          <Profile />
        </div>
      </UserProvider>
    </ThemeProvider>
  );
};
```

### Real-World Context Example: Shopping Cart
```jsx
const CartContext = createContext();

const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  
  const addToCart = (product) => {
    setItems(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      
      if (existingItem) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      
      return [...prev, { ...product, quantity: 1 }];
    });
  };
  
  const removeFromCart = (productId) => {
    setItems(prev => prev.filter(item => item.id !== productId));
  };
  
  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    
    setItems(prev => prev.map(item =>
      item.id === productId ? { ...item, quantity } : item
    ));
  };
  
  const clearCart = () => {
    setItems([]);
  };
  
  const getTotalPrice = () => {
    return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };
  
  const getTotalItems = () => {
    return items.reduce((sum, item) => sum + item.quantity, 0);
  };
  
  return (
    <CartContext.Provider value={{
      items,
      isOpen,
      setIsOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getTotalPrice,
      getTotalItems
    }}>
      {children}
    </CartContext.Provider>
  );
};

const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

// Components using the cart context
const ProductItem = ({ product }) => {
  const { addToCart } = useCart();
  
  return (
    <div className="product-item">
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
};

const CartIcon = () => {
  const { getTotalItems, setIsOpen } = useCart();
  
  return (
    <button 
      className="cart-icon"
      onClick={() => setIsOpen(true)}
    >
      🛒 Cart ({getTotalItems()})
    </button>
  );
};
```

---

## Performance Optimization

### React.memo
Prevent unnecessary re-renders of functional components.

```jsx
import { memo, useState } from 'react';

// Component that only re-renders when props change
const ExpensiveComponent = memo(({ name, age }) => {
  console.log('ExpensiveComponent rendered');
  
  return (
    <div>
      <h2>{name}</h2>
      <p>Age: {age}</p>
    </div>
  );
});

// Component with custom comparison
const SmartComponent = memo(({ user, settings }) => {
  return (
    <div>
      <h2>{user.name}</h2>
      <p>Theme: {settings.theme}</p>
    </div>
  );
}, (prevProps, nextProps) => {
  // Return true if props are equal (skip re-render)
  // Return false if props are different (re-render)
  return prevProps.user.name === nextProps.user.name &&
         prevProps.settings.theme === nextProps.settings.theme;
});

const Parent = () => {
  const [count, setCount] = useState(0);
  const [user] = useState({ name: 'John', age: 25 });
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>Increment</button>
      
      {/* This won't re-render when count changes */}
      <ExpensiveComponent name={user.name} age={user.age} />
    </div>
  );
};
```

### Lazy Loading and Code Splitting
```jsx
import { lazy, Suspense, useState } from 'react';

// Lazy load components
const HeavyComponent = lazy(() => import('./HeavyComponent'));
const UserDashboard = lazy(() => import('./UserDashboard'));
const AdminPanel = lazy(() => import('./AdminPanel'));

const App = () => {
  const [currentView, setCurrentView] = useState('home');
  
  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <UserDashboard />;
      case 'admin':
        return <AdminPanel />;
      case 'heavy':
        return <HeavyComponent />;
      default:
        return <div>Home Page</div>;
    }
  };
  
  return (
    <div>
      <nav>
        <button onClick={() => setCurrentView('home')}>Home</button>
        <button onClick={() => setCurrentView('dashboard')}>Dashboard</button>
        <button onClick={() => setCurrentView('admin')}>Admin</button>
        <button onClick={() => setCurrentView('heavy')}>Heavy Component</button>
      </nav>
      
      <main>
        <Suspense fallback={<div>Loading...</div>}>
          {renderView()}
        </Suspense>
      </main>
    </div>
  );
};
```

### Virtual Scrolling for Large Lists
```jsx
import { useState, useMemo } from 'react';

const VirtualizedList = ({ items, itemHeight = 50, containerHeight = 400 }) => {
  const [scrollTop, setScrollTop] = useState(0);
  
  const visibleItems = useMemo(() => {
    const startIndex = Math.floor(scrollTop / itemHeight);
    const endIndex = Math.min(
      startIndex + Math.ceil(containerHeight / itemHeight) + 1,
      items.length
    );
    
    return {
      startIndex,
      endIndex,
      items: items.slice(startIndex, endIndex)
    };
  }, [items, scrollTop, itemHeight, containerHeight]);
  
  const handleScroll = (e) => {
    setScrollTop(e.target.scrollTop);
  };
  
  return (
    <div
      style={{
        height: containerHeight,
        overflowY: 'auto'
      }}
      onScroll={handleScroll}
    >
      <div style={{ height: items.length * itemHeight, position: 'relative' }}>
        {visibleItems.items.map((item, index) => (
          <div
            key={item.id}
            style={{
              position: 'absolute',
              top: (visibleItems.startIndex + index) * itemHeight,
              height: itemHeight,
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              padding: '0 16px',
              borderBottom: '1px solid #eee'
            }}
          >
            {item.name} - {item.description}
          </div>
        ))}
      </div>
    </div>
  );
};

// Usage
const BigListExample = () => {
  const items = useMemo(() => 
    Array.from({ length: 10000 }, (_, i) => ({
      id: i,
      name: `Item ${i}`,
      description: `Description for item ${i}`
    }))
  , []);
  
  return (
    <div>
      <h2>Virtual Scrolling Example</h2>
      <VirtualizedList items={items} />
    </div>
  );
};
```

---

## Real-World Patterns

### Custom Hooks
Extract and reuse stateful logic.

```jsx
// Custom hook for API calls
const useApi = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    
    if (url) {
      fetchData();
    }
  }, [url]);
  
  return { data, loading, error };
};

// Custom hook for local storage
const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });
  
  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };
  
  return [storedValue, setValue];
};

// Custom hook for debouncing
const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);
  
  return debouncedValue;
};

// Using custom hooks
const UserSearch = () => {
  const [query, setQuery] = useState('');
  const [savedSearches, setSavedSearches] = useLocalStorage('savedSearches', []);
  const debouncedQuery = useDebounce(query, 500);
  
  const { data: users, loading, error } = useApi(
    debouncedQuery ? `/api/users/search?q=${debouncedQuery}` : null
  );
  
  const saveSearch = () => {
    if (query && !savedSearches.includes(query)) {
      setSavedSearches([...savedSearches, query]);
    }
  };
  
  return (
    <div>
      <input 
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search users..."
      />
      <button onClick={saveSearch}>Save Search</button>
      
      <div>
        <h3>Saved Searches:</h3>
        {savedSearches.map((search, index) => (
          <button key={index} onClick={() => setQuery(search)}>
            {search}
          </button>
        ))}
      </div>
      
      {loading && <div>Loading...</div>}
      {error && <div>Error: {error}</div>}
      
      {users && (
        <div>
          <h3>Search Results:</h3>
          {users.map(user => (
            <div key={user.id}>
              <h4>{user.name}</h4>
              <p>{user.email}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
```

### Higher-Order Components (HOCs)
```jsx
// HOC for authentication
const withAuth = (WrappedComponent) => {
  return (props) => {
    const { user } = useUser();
    
    if (!user) {
      return <div>Please log in to access this page.</div>;
    }
    
    return <WrappedComponent {...props} />;
  };
};

// HOC for loading states
const withLoading = (WrappedComponent) => {
  return (props) => {
    if (props.loading) {
      return <div>Loading...</div>;
    }
    
    return <WrappedComponent {...props} />;
  };
};

// Using HOCs
const Dashboard = ({ user }) => {
  return (
    <div>
      <h1>Welcome, {user.name}!</h1>
      <p>This is your dashboard.</p>
    </div>
  );
};

const ProtectedDashboard = withAuth(withLoading(Dashboard));
```

### Error Boundaries
```jsx
import { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  
  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    // Log to error reporting service
  }
  
  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <h2>Something went wrong.</h2>
          <details>
            {this.state.error && this.state.error.toString()}
          </details>
          <button onClick={() => this.setState({ hasError: false, error: null })}>
            Try again
          </button>
        </div>
      );
    }
    
    return this.props.children;
  }
}

// Usage
const App = () => {
  return (
    <ErrorBoundary>
      <Header />
      <ErrorBoundary>
        <MainContent />
      </ErrorBoundary>
      <Footer />
    </ErrorBoundary>
  );
};
```

### Compound Components Pattern
```jsx
const Tabs = ({ children, defaultTab = 0 }) => {
  const [activeTab, setActiveTab] = useState(defaultTab);
  
  return (
    <div className="tabs">
      {React.Children.map(children, (child, index) =>
        React.cloneElement(child, { activeTab, setActiveTab, index })
      )}
    </div>
  );
};

const TabList = ({ children, activeTab, setActiveTab }) => {
  return (
    <div className="tab-list">
      {React.Children.map(children, (child, index) =>
        React.cloneElement(child, { 
          isActive: activeTab === index,
          onClick: () => setActiveTab(index),
          index
        })
      )}
    </div>
  );
};

const Tab = ({ children, isActive, onClick }) => {
  return (
    <button 
      className={`tab ${isActive ? 'active' : ''}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

const TabPanels = ({ children, activeTab }) => {
  return (
    <div className="tab-panels">
      {React.Children.toArray(children)[activeTab]}
    </div>
  );
};

const TabPanel = ({ children }) => {
  return <div className="tab-panel">{children}</div>;
};

// Usage
const App = () => {
  return (
    <Tabs defaultTab={0}>
      <TabList>
        <Tab>Tab 1</Tab>
        <Tab>Tab 2</Tab>
        <Tab>Tab 3</Tab>
      </TabList>
      
      <TabPanels>
        <TabPanel>
          <h2>Content 1</h2>
          <p>This is the first tab content.</p>
        </TabPanel>
        <TabPanel>
          <h2>Content 2</h2>
          <p>This is the second tab content.</p>
        </TabPanel>
        <TabPanel>
          <h2>Content 3</h2>
          <p>This is the third tab content.</p>
        </TabPanel>
      </TabPanels>
    </Tabs>
  );
};
```

---

## Complete Real-World Example: E-commerce App

```jsx
// Complete e-commerce application structure
const EcommerceApp = () => {
  return (
    <Router>
      <CartProvider>
        <UserProvider>
          <ThemeProvider>
            <div className="app">
              <ErrorBoundary>
                <Header />
                <Suspense fallback={<div>Loading page...</div>}>
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/products" element={<ProductsPage />} />
                    <Route path="/product/:id" element={<ProductDetailPage />} />
                    <Route path="/cart" element={<CartPage />} />
                    <Route path="/checkout" element={
                      <ProtectedRoute>
                        <CheckoutPage />
                      </ProtectedRoute>
                    } />
                  </Routes>
                </Suspense>
                <Footer />
              </ErrorBoundary>
            </div>
          </ThemeProvider>
        </UserProvider>
      </CartProvider>
    </Router>
  );
};
```

This guide covers the essential React concepts you need to master. The key to breaking out of tutorial hell is:

1. **Practice building complete projects** - Don't just follow tutorials
2. **Focus on patterns** - Understanding when and why to use each concept
3. **Start simple and gradually add complexity**
4. **Build real-world applications** with authentication, API calls, and state management
5. **Learn debugging techniques** and error handling

Remember: React is just JavaScript with some special patterns. Master the fundamentals, practice consistently, and you'll become proficient!
