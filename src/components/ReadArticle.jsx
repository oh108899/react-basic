function ReadArticle({ mode, title, desc, difficulty, onChangeMode }) {
  return (
    <section>
      <article>
        <h2>{title}</h2>
        <p>{desc}</p>
        
        {
          mode !== 'welcome' && (
            <>
              <p>난이도:{difficulty}</p>
              <hr />
              <div className="menu">
                <a href="/update" className="secondary" onClick={(e) => {
                  e.preventDefault();
                  onChangeMode('update');
                }}>update</a>
                <a href="/delete" className="danger" onClick={(e) => {
                  e.preventDefault();
                  onChangeMode('delete');
                }}>delete</a>
              </div>
            </>
          )
        }


      </article>

    </section>
  )
}

export default ReadArticle;