import { useState } from "react";
import "../style/todo_form.css";

const TodoForm = ({ todo, setTodo }) => {
	const [formData, setFormData] = useState({
		id: 0,
		title: "",
	});

	// This functions handles changes in the input state
	// The spread operator creates a copy of the `formData` object, preserving the properties and values.
	// Then it is updated with the corresponfing property and value
	const handleChange = (e) => {
		e.preventDefault();
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

	const submitForm = (e) => {
		e.preventDefault();

		if (formData.title === "") {
			alert("please, add a title");
		} else {
			setTodo((prev) => [
				{
					...formData,
					id: crypto.randomUUID(),
				},
				...prev,
			]);
			setFormData({
				title: "",
			});
		}
	};
	return (
		<div className="todo-form">
			<h1>Todo App</h1>
			<p className="form-subtitle">Create a task and stay productive.</p>

			<form onSubmit={submitForm}>
				<label htmlFor="title">Task title</label>

				<input
					id="title"
					name="title"
					type="text"
					placeholder="What needs to be done?"
					value={formData.title}
					onChange={handleChange}
				/>

				<button type="submit">Add Task</button>
			</form>
		</div>
	);
};

export default TodoForm;
