import "./App.css";
import Header from "./components/Header";
import {Routes, Route} from "react-router-dom";
import { CounterContext } from "./CounterContext";
import HomePage from "./components/HomePage";
import {useState} from "react";

const Page=({title})=> <h2 style={{padding:"20px"}}>{title} 페이지</h2>;

function App() {
  
    const [count, setCount] =useState(0);

  return (
    <CounterContext.Provider value={{count, setCount}}>
      <Header />
      <Routes>
        <Route path="/" element ={<HomePage  />} />
        <Route path="/notice" element ={<Page title="공지사항" />} />
        <Route path="/manual" element ={<Page title="매뉴얼" />} />
        <Route path="/qna" element ={<Page title="Q&A" />} />
        <Route path="/program" element ={<Page title="비교과과정" />} />
        <Route path="/mypage" element ={<Page title="마이페이지" />} />
      </Routes>
    </CounterContext.Provider>
  )
}

export default App;
