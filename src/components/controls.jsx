import { memo } from "react";

function Controls({onChangeMode}){
  return(
    <div className="menu">
      <a href="/create" className="primary" onClick={(e)=>{
        e.preventDefault();
        onChangeMode('create');
      }}>Create task</a>
      
    </div>
  )
}
export default memo(Controls);