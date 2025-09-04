import './Sidebar.css';
function Sidebar() {
    return (
        <section className='sidebar' >
        <button>
            <img src="src\assets\ChatGPT Image Aug 2, 2025, 10_09_26 PM.png" alt="gpt-logo" className='logo'></img>
     <span> <i className="fa-solid fa-pen-to-square"></i></span>
        </button>
           
           
          <ul className='history'>
<li>thread1 </li>

<li>thread 2</li>          </ul>
          

           <div className='signin'>
            signin
           </div>
        </section>
    )
} 
export default Sidebar;