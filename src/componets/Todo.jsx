import { useState } from "react";
import styles from "../styles/Todo.module.css"

const Todo = () => {
    const [text,setText]=useState("")

    const [todos, setTodos] = useState([])

    const handleSubmit = (event) => {
        event.preventDefault()
        setTodos([...todos,text])
        console.log(todos);
        

        setText("")
        
    }

  return (
    <div className={styles.container}>
        <form className={styles.form} onSubmit={handleSubmit}>
            <h2>Todolis</h2>
            <div className={styles.inputGroup}>
              <input 
               type="text" 
               placeholder="enter text"
               className={styles.input}
               onChange={(event)=>setText(event.target.value)}
               value={text}
               />
               <button className={styles.button} type="sudmit">add</button>
            </div>      
        </form>

        <ul className={styles.list}>
            {todos.map((item) =>(
                <li className={styles.todo} key>{item}</li>
            ))}
        </ul>
    </div>
  );
}

export default Todo;
