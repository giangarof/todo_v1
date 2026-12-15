import { useState } from "react";

import "./style/app.css";
import TodoForm from "./screen/TodoForm";
import Todos from "./screen/Todos";

function App() {
	const [todo, setTodo] = useState([]);

	return (
		<div className="app-container">
			<header className="app-header">
				<h1>My Tasks</h1>
				<p>Organize your day, one task at a time.</p>
			</header>

			<main className="todo-layout">
				<section className="todo-form-section">
					<TodoForm todo={todo} setTodo={setTodo} />
				</section>

				<section className="todo-list-section">
					<h2>My To-Do List</h2>
					{todo.length === 0 ? (
						<>
							<p className="empty-message">Your tasks will appear here.</p>
						</>
					) : (
						<>
							<Todos todos={todo} setTodo={setTodo} />
						</>
					)}
				</section>
			</main>
		</div>
	);
}

export default App;
