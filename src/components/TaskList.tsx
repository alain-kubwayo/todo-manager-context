const TaskList = () => {
    return ( 
        <section>
        <h2>Your Tasks</h2>
        <label className="flex gap-2">
            <input type="checkbox" />
            <span>Write project brief</span>
        </label>
        <label className="flex gap-2">
            <input type="checkbox" />
            <span>Review pull request</span>
        </label>
        <label className="flex gap-2">
            <input type="checkbox" />
            <span>Send invoice</span>
        </label>
    </section>
     );
}
 
export default TaskList;
