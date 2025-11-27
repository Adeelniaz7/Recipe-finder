import { useState } from "react";

const SearchBar =({ onSearch })=> {
    const [text, setText] = useState("");

    const handleSearch = () => {
        onSearch(text);
    };
    return (
        <div style={{textAlign:"center",margin:"20px 0"}}>
            <input type="text" placeholder="Search recipe e.g.Chicken" value={text} onChange={(e) => setText(e.target.value)}
                style={{ padding: "10px", width: "250px", border: "2px solid #ddd", borderRadius: "8px", fontSize: "16px" }}></input>
            <button onClick={handleSearch} style={{ marginLeft: "10px", padding: "10px 20px", background: "#ff914d", border: "none", borderRadius: "8px", color: "white", cusor: "pointer", fontSize: "16px" }}>Search</button>

        </div>
    );
};
export default SearchBar;