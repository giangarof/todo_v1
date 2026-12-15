import "../style/todos.css";
const Todos = ({ todos, setTodo }) => {
	// in this onClick method is being deleted by filtering all the to-dos but the one being selected
	const deleteTodo = (id) => {
		
		setTodo((prev) => {
			const current = prev.filter((todo) => todo.id !== id);
			return current;
		});
	};
	return (
		<div className="todos-container">
			{todos.map((x) => (
				<div className="todo-item" key={x.id}>
					<span className="todo-title">{x.title}</span>

					<button
						onClick={() => deleteTodo(x.id)}
						className="todo-delete"
						type="button"
					>
						&times;
					</button>
				</div>
			))}
		</div>
	);
};

export default Todos;
