import { useState } from "react";
import "./App.css";
import { Book } from "./components/Book";

function App() {
  const [paperContent, setPaperContent] = useState<string[]>(["", ""]);

  return (
    <div className="app-container">
      <div>
        <p className="initial-text">THIS IS MY BOOK REACT</p>
      </div>
      <div className="book-container">
        <Book paperContent={paperContent} setPaperContent={setPaperContent} />
      </div>
    </div>
  );
}

export default App;
