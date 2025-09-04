import './ChatWindow.css';
import Chat from './Chat.jsx';

function ChatWindow() {
    return (
        <div className="chatWindow">
           <div className='navbar'>
<spna>VGPT <i className="fa-solid fa-down-from-bracket"></i></spna>
<div className="userIconDiv"><span><i className="fa-solid fa-user"></i></span></div>
           </div>
         <Chat></Chat>
         <div className='input'>
<div className="userInpur">
    <input placeholder='Ask Anything'></input>
    <div id="submit">
        <i class="fa-brands fa-galactic-senate"></i>

    </div>
</div>
<p className='info'>VGPT can make mistakes. Check important info. See Cookie Preferences.</p>
         </div>
        </div>
    )
}
export default ChatWindow;