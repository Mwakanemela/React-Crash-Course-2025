import { useState } from "react";

function PersonalizedGreeting() {
    //declaring state variables with initial variables
    const [name, setName] = useState("")
    const [message, setMessage] = useState("")

    // handle input(form data) change
    const handleChange = (event)=> {
        setName(event.target.value)
    }

    // handle button click
    const handleButtonClick = (event) => {
        const newMessage = `Hello ${name}`
        setMessage(newMessage)
    }

    // render input(form) field, button and message
    return (
        <div>
            <input 
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={handleChange}
            />
            <button onClick={handleButtonClick}>Greet Me!</button>
            <h2>{message}</h2>
        </div>
    )
}

export default PersonalizedGreeting