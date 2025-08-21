import { FaTrash, FaRegCircle, FaFile, FaEdit, FaTimes } from "react-icons/fa";
import { FaCircleCheck } from "react-icons/fa6";
import { FaRegStickyNote } from "react-icons/fa";

function TaskList({ tasks, descriptionIndex, setDescriptionIndex, toggleCompletion, deleteTask, editTask, editDescription }) {
    return (
        <div className="task-list" >
            {tasks.length === 0 ? (
                <p className="no-tasks">No tasks yet</p>
            ) : (tasks.map((task, index) => (
                <div key={index}>
                    <div
                        className={`task-item ${task.completed ? "completed" : "pending"}`}>
                        <FaFile className="task-icon" color={task.completed ? "green" : "grey"} />
                        <span className="task-text" onClick={() => setDescriptionIndex(
                            descriptionIndex === index ? null : index)}
                            style={{ cursor: "pointer" }}>
                            {task.text}
                        </span>
                        <span onClick={() => toggleCompletion(index)}>
                            {task.completed ? (<FaCircleCheck color="green" />) : (<FaRegCircle color="gray" />)}
                        </span>
                        <span onClick={() => deleteTask(index)}>
                            <FaTrash color="gray" />
                        </span>
                        <span onClick={() => editTask(index)}>
                            <FaEdit color="gray" />
                        </span>
                        <span onClick={() => editDescription(index)}>
                            <FaRegStickyNote color="gray" cursor={"pointer"} />
                        </span>
                    </div>

                    {/* Description Box */}
                    {descriptionIndex === index ? (
                        <div className="description-box">
                            <div className="description-header">
                                <strong>Description</strong>
                                <FaTimes
                                    style={{ cursor: "pointer" }}
                                    onClick={() => setDescriptionIndex(null)}
                                />
                            </div>
                            <p>{task.description || "No description"}</p>
                        </div>
                    ) : null}
                </div>
            ))
            )}
        </div>
    );
}
export default TaskList;