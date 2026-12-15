
import { useState , useEffect } from "react";


const GreetingTitle = () => {
    const [name, setName] = useState('');
    const [greeting, setGreeting] = useState('Hello');

    useEffect(() => {
        if (!name) {
            document.title = 'Welcome';
        } else {
            document.title = `${greeting}, ${name}`;
        }
    },

    [name, greeting]);


    return (
        <div>
            <h1>Enter Your Name</h1>
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <br />
            <input
                type="text"
                value={greeting}
                onChange={(e) => setGreeting(e.target.value)}
                placeholder="Greeting"
            />
        </div>
    )


}

export default GreetingTitle;