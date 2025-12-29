import './App.css'
import MyHeader from './components/MyHeader'
import ReadArticle from './components/ReadArticle'
import MyNav from './components/MyNav'
import Controls from './components/controls'
import CreateArticle from './components/CreateArticke'
import { useState } from 'react'
import { useCallback } from 'react'
import UpdateArticle from './components/UpdateArticle'
import _default from 'eslint-plugin-react-refresh'

function App() {
  const [maxId, setMaxId] = useState(3);
  const [id, setId] = useState(1);
  const [mode, setMode] = useState('welcome');
  const [welcome] = useState({
    title: 'welcome',
    desc: 'welcome to FrontEnd.'
  })
  const [subject] = useState({
    title: '프론트엔드 개발자',
    desc: '기본언어인 html, css, javascript부터 학습합니다.'
  });
  const [menus, setMenus] = useState([
    { id: 1, title: 'UI/UX 개발', desc: '사용자 인터페이스와 사용자가 웹사이트를 이용하면 느끼고 생각하는 총체적 경험을 개발', difficulty:1},
    { id: 2, title: '재사용이 가능한 UI 개발', desc: '앵귤러, 리엑트, 뷰등의 자바스크립트 프레임워크를 가지고 재사용할 수 있는 UI를 만든다.', difficulty:2 },
    { id: 3, title: '애니메이션 구현', desc: 'CSS 또는 javascript를 사용해 다양한 효과의 애니메이션 구현한다.', difficulty:3 }
  ]);
  let _title = null;
  let _desc = null;
  let _article = null;
  let _difficulty = null;

  const handleChangeMode = useCallback((id) => {
    setMode("read");
    setId(id);
  }, []);
  const handleHeaderMode = useCallback(() => {
    setMode('welcome');
  }, []);
  const handleControl = useCallback((_mode) => {
    setMode(_mode);
    if(_mode === 'delete'){
      if(window.confirm('삭제?')){
        setMenus(prev=>prev.filter(m=>m.id !== id));
        setMode('welcome')
      }
    }
  }, [id]);

  if (mode === 'welcome') {
    _title = welcome.title;
    _desc = welcome.desc;
    _article = <ReadArticle mode={mode} title={_title} desc={_desc} onChangeMode/>
  } else if (mode === 'read') {
    const selected = menus.find(menu => menu.id === id);
    _title = selected.title;
    _desc = selected.desc;
    _difficulty = selected.difficulty;
    _article = <ReadArticle
      title={_title} desc={_desc} difficulty={_difficulty}
      onChangeMode={handleControl}

    />
  } else if (mode === 'create') {
    _article = <CreateArticle onsubmit={(_title, _desc, _difficulty) => {
      const newId = maxId + 1
      // let _menus = menus.concat({id:newId, title:_title, desc:_desc})
      let _menus = [...menus, { id: newId, title: _title, desc: _desc ,difficulty : _difficulty}]
      setMenus(_menus);
      setMaxId(newId);
      setId(newId);
      setMode('read');
    }} />
  } else if (mode === 'update') {
    const selected = menus.find(menu => menu.id === id);
    _title = selected.title;
    _desc = selected.desc;
    _difficulty = selected.difficulty;
    _article = <UpdateArticle title={_title} desc={_desc} difficulty={_difficulty} onsubmit={(_title, _desc , _difficulty) => {
      setMenus(prev=> prev.map(m=> m.id === id? {...m, title:_title, desc:_desc , difficulty:_difficulty}:m))
      setMode('read');
    }} />
  } 


  return (
    <>
      <MyHeader
        title={subject.title}
        desc={subject.desc}
        onChangeMode={handleHeaderMode}
      />
      <MyNav
        data={menus}

        onChangeMode={handleChangeMode}
      />
      {_article}
      <hr />
      <Controls
        onChangeMode={handleControl}
      />
    </>
  )
}

export default App
