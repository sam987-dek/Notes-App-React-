import React, { useState } from "react";
import { X } from "lucide-react";

function App() {
  const [title, settitle] = useState("");
  const [details, setDetails] = useState("");

  const [tasks, settasks] = useState([]);

  const SubmitHandler = (e) => {
    e.preventDefault();

    const newTask = [...tasks];
    newTask.push({ title, details });
    settasks(newTask);

    settitle("");
    setDetails("");
  };

  const DeleteNote = (idx) => {
    const copyTasks = [...tasks];
    copyTasks.splice(idx, 1);
    settasks(copyTasks);
  };

  return (
    <div className="bg-black lg:flex h-screen text-white">
      <form
        className="flex items-start flex-col lg:w-1/2  gap-5 p-10"
        onSubmit={(e) => {
          SubmitHandler(e);
        }}
      >
        <h1 className="text-3xl font-bold">Add Notes</h1>

        <input
          type="text"
          placeholder="Enter Task Heading.."
          className="px-5  w-full font-medium py-2 border-2 outline-none rounded"
          value={title}
          onChange={(e) => {
            settitle(e.target.value);
          }}
        />

        <textarea
          type="text"
          placeholder="Enter Task Details"
          className="px-5 w-full  h-32 font-medium py-2 border-2 outline-none  rounded h-20"
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        />

        <button className="bg-white active:bg-gray-300 active:scale-95 w-full outline-none font-medium text-black rounded px-5 py-2 ">
          Add Notes
        </button>

        {/* <img src='https://static.vecteezy.com/system/resources/thumbnails/049/578/155/small/a-black-and-white-drawing-of-a-man-writing-png.png'
       className='h-62 px-5 py-2 rotate-y-180'></img> */}
      </form>
      <div className="bg-gray-900 lg:border-l-1 lg:w-1/2 p-10">
        <h1 className="font-bold text-3xl">Recent Notes </h1>

        <div className="flex flex-wrap gap-8 mt-5 h-[90%] overflow-auto">
          {tasks.map((elem, idx) => {
            return (
              <div
                key={idx}
                className="relative h-52 w-45 rounded-2xl  text-black p-4 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] bg-cover py-8 px-4"
              >
                <h2
                  onClick={() => {
                    DeleteNote(idx);
                  }}
                  className="absolute text-xs right-5 top-5 p-1 rounded-full active:scale-95 bg-red-500"
                >
                  <X size={16} color="white" strokeWidth={2.5} />
                </h2>
                <h3 className="font-bold text-xl leading-tight">
                  {elem.title}
                </h3>
                <p className="mt-5 leading-tight text-sm text-gray-400">
                  {elem.details}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default App;
