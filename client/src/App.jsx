import { useState, useEffect } from "react";
import "./App.css";

function App() {
    const [count, setCount] = useState(0);
    const [message, setMessage] = useState(null);

    useEffect(() => {
        fetch("http://localhost:5000/api/message")
        // fetch("/api/message")    if using proxy in vite.config.js for cors error but not recommended for production
            .then((response) => response.json())
            .then((data) => {
                console.log(data);
                setMessage(data.message);
            })
            .catch((error) => {
                console.error("Error fetching data:", error);
            });
    }, []);
    return (
        <>
            <h1>Welcome to frontend</h1>
            <div className="card">
                <button onClick={() => setCount((count) => count + 1)}>
                    count is {count}
                </button>
            </div>
            <p>{message ? message : "Loading message from server..."}</p>
        </>
    );
}

export default App;
