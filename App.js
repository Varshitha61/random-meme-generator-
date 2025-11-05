import React, { useState } from "react";
import "./App.css";

function App() {
  const [topText, setTopText] = useState("");
  const [bottomText, setBottomText] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [memeImage, setMemeImage] = useState(null);

  const generateMeme = () => {
    const memeAPI = "https://api.imgflip.com/get_memes";
    fetch(memeAPI)
      .then((res) => res.json())
      .then((data) => {
        const memes = data.data.memes;
        const randomMeme = memes[Math.floor(Math.random() * memes.length)];
        setMemeImage(randomMeme.url);
      });
  };

  return (
    <div className="app">
      <h1>Meme Generator 😆</h1>
      <div className="inputs">
        <input
          type="text"
          placeholder="Top text"
          value={topText}
          onChange={(e) => setTopText(e.target.value)}
        />
        <input
          type="text"
          placeholder="Bottom text"
          value={bottomText}
          onChange={(e) => setBottomText(e.target.value)}
        />
        <button onClick={generateMeme}>Generate Random Meme</button>
      </div>

      <div className="meme">
        {memeImage && (
          <div className="meme-container">
            <img src={memeImage} alt="meme" />
            <h2 className="top">{topText}</h2>
            <h2 className="bottom">{bottomText}</h2>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
