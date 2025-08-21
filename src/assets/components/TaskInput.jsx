
function TaskInput({taskText,setTaskText,addTask}){
    return(
      <div className="input">
        <input
          type="text"
          className="input-box"
          placeholder="Enter a task"
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
        />
        <button className="add-btn" onClick={addTask}>
          Add
        </button>
      </div>
  );
}
export default TaskInput;



