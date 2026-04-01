import { useState } from "react";

function SearchBar({ onSearch }) {
    const [input, setInput] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!input.trim()) return;
        onSearch(input);
        setInput(""); // clear input after search
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
            <input
                type="text"
                placeholder="Enter ingredients (e.g., chicken, rice)"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                style={{ padding: "10px", width: "300px", marginRight: "10px" }}
            />
            <button type="submit" style={{ padding: "10px 20px" }}>Search</button>
        </form>
    );
}

export default SearchBar;