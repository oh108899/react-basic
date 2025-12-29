import { useState } from "react";

function UpdateArticle({title, desc, difficulty, onsubmit}) {
  const [newTitle, setNewTitle] = useState(title)
  const [newDesc, setnewDesc] = useState(desc)
  const [newDifficulty, setNewDifficulty] = useState(difficulty)
  console.log(newDifficulty)
  return(
    <section>
      <article>
        <h2>Update Article</h2>
        <form action="/create_process" method="POST" onSubmit={(e)=>{
          e.preventDefault();
          onsubmit(newTitle,newDesc ,newDifficulty)
        }}>
          <p>
            <label htmlFor="title">Title:</label>
            <input type="text" name="title" placeholder="title" id="title" value={newTitle} onChange={(e)=>{
              setNewTitle(e.target.value)
            }}/>
          </p>
          <p>
            <label htmlFor="desc">Description:</label>
            <textarea id="desc" name="desc" placeholder="description" value={newDesc} onChange={(e)=>{
              setnewDesc(e.target.value)}} ></textarea>
          </p>
          <p>
            <label htmlFor="difficulty">난이도:</label>
            <input type="number" name="difficulty" id="difficulty" value={newDifficulty} onChange={(e)=>{
              setNewDifficulty(e.target.value)
            }} />
          </p>
          <button className="primary">Submit</button>
        </form>
      </article>
    </section>
  )
}

export default UpdateArticle;