import { useState } from "react";

function Card({ image, title, comment, author, date, increaseGlobalLikes, increaseGlobalDislikes }) {
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);

  const [comments, setComments] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const cardStyle = {
    border: "1px solid #ccc",
    padding: "15px",
    margin: "10px",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  };

  const imgStyle = {
    width: "100%",
    height: "200px",
    objectFit: "cover",
    objectPosition: "center",
    marginBottom: "10px",
  };

  const handleAddComment = () => {
    if (inputValue.trim() === "") return;
    setComments([...comments, inputValue]);
    setInputValue("");
  };

  return (
    <div style={cardStyle}>
      <img src={image} alt={title} style={imgStyle} />

      <h2>{title}</h2>

      <p>{comment}</p>

      <p><strong>Author:</strong> {author}</p>

      <p><strong>Uploaded:</strong> {date}</p>
      
      
      <div style={{ margin: "10px 0" }}>
        <button onClick={() => {
            setLikes(likes + 1);
            increaseGlobalLikes();
          }}
          style={{ marginRight: "10px" }}
        >
          👍 {likes}
        </button>

        <button onClick={() => {
            setDislikes(dislikes + 1);
            increaseGlobalDislikes();
          }}
        >
          👎 {dislikes}
        </button>
      </div>

      <div>
        <input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Add a comment"
        />
        <button onClick={handleAddComment}>Add</button>
      </div>

      <ul style={{ listStyle: "disc", textAlign: "left", padding: 0 }}>
        {comments.map((c, i) => (
          <li key={i}>{c}</li>
        ))}
      </ul>
    </div>
    
  );
}

export default Card;


