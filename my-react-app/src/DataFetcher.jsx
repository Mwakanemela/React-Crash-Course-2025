import { useState, useEffect } from "react";

function DataFetcher() {

    const [data, setData] = useState([])

    useEffect(()=> {
        console.log("Component has been mounted")

        // fetch("https://jsonplaceholder.typicode.com/posts")
        fetch("http://localhost:3001/api/notes")
        .then(response=>{
            if(!response.ok) {
                throw new Error("Network response not ok")
            }
            return response.json()
        })
        .then(data=>setData(data))
        .catch(error=>console.log("Error fetching data", error))
    }, []) // empty dependency array ensures it runs once on mount

    return (
        <div>
            <h2>Fetched Notes:</h2>
            <ul>
                {data.map(item=>(
                    <li key={item.id}>{item.content}</li>
                ))}
            </ul>
        </div>
    )
}

export default DataFetcher