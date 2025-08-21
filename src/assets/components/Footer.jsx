
function Footer({ totalTasks, deleteAll}) {
    return (
        <div className="footer">
            <span>Total Task: {totalTasks}</span>
            <button className="delete-all-btn" onClick={deleteAll} >DELETE ALL</button>
        </div>
    );
}
export default Footer;