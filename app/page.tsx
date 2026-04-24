'use client';

import { useState , useEffect, } from "react";
import { Todo } from "./types/todo";
import { dummyTodos }  from "./data/dummyTodos";
import TodoList from "./components/TodoList";
import { WeatherData } from "./types/weather";
import { weatherMap } from "./types/weathercode"



export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  
  useEffect(() => {
  const data = localStorage.getItem("todos");

  if (data) {
    setTodos(JSON.parse(data));
  } else {
    setTodos(dummyTodos);
  }
}, []);

  const [text,setText] = useState("");
  const active = todos.filter((todo) => !todo.completed).length;
  const completed = todos.filter((todo) => todo.completed).length;
  const [filter,setFilter] = useState("all");
  const [editingId, setEditingId] = useState<number | null>(null);


  const addTodo = () => {
    if (text.trim() === "") {
      alert ("入力ができていません");
      return ;
    }

    const newTodo: Todo = {
      id : Date.now(),
      text: text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setText("");
  }

  const deleteTodo = (id:number) => {
      const newTodos = todos.filter((todo) => todo.id !== id);
      setTodos(newTodos);
    };


  const handleToggle = (id:number) => {
    setTodos(
      todos.map((todo) => 
        todo.id === id
          ? {...todo, completed: !todo.completed }
          : todo
      )
    )
  }

  const filteredTodos = todos.filter((todo) => {
    if  (filter === "active") return !todo.completed;
    if  (filter === "completed") return todo.completed;
    return true;
  });



  useEffect(() => {
    localStorage.setItem("todos",JSON.stringify(todos))
  },[todos]);

  const handleEdit = (id:number) => {
    setEditingId(id);
  };

const saveEdit = (id: number, newText: string) => {
  if(newText.trim() === "") {
    alert ("文字を入力してください");
    return;
  }

  setTodos(
    todos.map((todo) =>
      todo.id === id ? { ...todo, text: newText } : todo
    )
  );
  setEditingId(null);
};

  const cancelEdit = () => {
    setEditingId(null);
  };

  // 天気IPA
const [weather, setWeather] = useState<WeatherData | null>(null);
const [loadingWeather, setLoadingWeather] = useState(false);


  useEffect(() => {
    const fetchWeather = async () => {
      setLoadingWeather(true);
      try {
        const res = await fetch (
          "https://api.open-meteo.com/v1/forecast?latitude=33.5902&longitude=130.4017&current=temperature_2m,wind_speed_10m,weather_code&timezone=Asia%2FTokyo"
        );
        const data = await res.json();
          
      setWeather({
        temperature: data.current.temperature_2m,
        windspeed: data.current.wind_speed_10m,
        weathercode: data.current.weather_code,
        time: data.current.time,
      });
      }catch (error) {
        console.error("天気情報取得失敗",error);
      }finally {
        setLoadingWeather(false);
      }
      };
      fetchWeather();
    
  },[]);
  return (

<div className="m-5">
  <h1>Todo App</h1>

    <div className="border border-gray-300 rounded p-3 mb-4">
      <h2 className="">今日の天気</h2>
      {loadingWeather ? (
        <p>読み込み中</p>
      ): weather ? (
        <div>
          <p>天気：{weather.temperature}℃</p>
          <p>風速：{weather.windspeed}</p>
          <p>天気コード：{weatherMap[weather.weathercode] ?? "不明"} </p>
          <p>時刻: {weather.time.replace("T", " ")}
</p>
        </div>
      ): (
        <p>天気情報を取得できませんでした。</p>
      )}

    </div>

  <p>todo件数{todos.length}件</p>
  <p>未達成件数{ active }</p>
  <p>達成件数{ completed }</p>
  <input className="border border-gray-300 rounded px-2 py-1 mr-2"
    value={text}
    onChange={(e) => setText(e.target.value)}
  />
  <button onClick={addTodo}>追加</button>
  <div>

    <button className="border border-gray-300 rounded px-2 py-1 mr-2" onClick={() => setFilter("all")}>全て表示</button>
    <button className="border border-gray-300 rounded px-2 py-1 mr-2" onClick={() => setFilter("active")}>未完了を表示</button>
    <button className="border border-gray-300 rounded px-2 py-1 mr-2" onClick={() => setFilter("completed")}>完了を表示</button>
  </div>
<TodoList
  todos={filteredTodos}
  deleteTodo={deleteTodo}
  handleToggle={handleToggle}
  editingId={editingId}
  handleEdit={handleEdit}
  saveEdit={saveEdit}
  cancelEdit={cancelEdit}
  
/>
</div>
  );
}
