import React, { useState } from "react";
import { X } from "lucide-react";

const NOTES_STORAGE_KEY = "notes-app:notes";

const readStoredNotes = () => {
  const storedNotes = localStorage.getItem(NOTES_STORAGE_KEY);
  return storedNotes ? JSON.parse(storedNotes) : [];
};

const App = () => {
  const [title, settitle] = useState("");
  const [Details, setDetails] = useState("");
  const [Task, setTask] = useState(readStoredNotes);

  const submitHandler = (e) => {
    e.preventDefault();

    let copyTask = [...Task];
    copyTask.push({ title, Details });
    setTask(copyTask);
    localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(copyTask));
    settitle("");
    setDetails("");
  };

  const dele = (index) => {
    const copyTask = [...Task];
    copyTask.splice(index, 1);

    setTask(copyTask);
    localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(copyTask));
  };

  const allDelete = (e) => {
    e.preventDefault();
    localStorage.removeItem(NOTES_STORAGE_KEY);
    setTask([]);
  };

  const oldNotes=(e)=>{
    e.preventDefault();
    setTask(readStoredNotes());

  }

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-black text-white">
      <div className="flex justify-center ">
        <h1 className="text-6xl mt-2">NOTES</h1>
      </div>
      <div className="flex flex-col justify-between gap-6 px-4 sm:px-8 md:flex-row">
        <form
          action=""
          className="flex w-full max-w-2xl flex-col items-start gap-4 p-2"
          onReset={(e)=>{oldNotes(e)}}
        >
          <input
            type="text"
            placeholder="Enter Notes Heading"
            value={title}
            onChange={(e) => {
              settitle(e.target.value);
            }}
            className="mt-4 w-full rounded border-2 px-5 py-5 font-medium hover:border-blue-400 sm:mt-10 sm:py-7"
          />
          <textarea
            placeholder="Enter Details"
            value={Details}
            onChange={(e) => {
              setDetails(e.target.value);
            }}
            className="h-40 w-full rounded border-2 px-5 py-5 font-medium hover:border-blue-400"
          ></textarea>
          <div className="flex gap-37">
            <button
              className="bg-white text-black px-5 py-2 w-64 h-12 rounded mt-6 font-medium hover:bg-gray-400 active:scale-95"
              onClick={(e) => {
                submitHandler(e);
              }}
            >
              Add Notes
            </button>

            <button
              className="bg-red-400 px-5 py-2 w-64 mt-6 rounded  hover:bg-red-600 active:saturate-150 active:scale-95"
              onClick={(e) => {
                allDelete(e);
              }}
            >
              Delete All Notes
            </button>
            
          </div>
        </form>
        <img
          src="https://static.vecteezy.com/system/resources/thumbnails/049/578/155/small/a-black-and-white-drawing-of-a-man-writing-png.png"
          className="mx-auto mt-4 h-auto w-2/3 max-w-100 rotate-y-180 md:mr-4 md:mt-10 md:w-1/3 "
          alt=""
        />
      </div>
      <div className="w-full flex-1 border-t-4 bg-gray-900 p-10">
        <h1 className=" text-4xl flex justify-center font-bold pl-2">
          Your Notes
        </h1>
        <div className="flex flex-wrap mt-4 gap-4  justify-center h-full overflow-auto w-full">
          {Task.length === 0 ? (
            <p>No notes yet</p>
          ) : (
            Task.map((task, index) => (
              <div
                key={index}
                className="h-56 w-46 overflow-hidden rounded-2xl bg-cover bg-center bg-[url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNQA2QLVM_-0CrMxHgpCd9QgZ_iTfhVJeJfNN-79_aSA&s=10)] p-3 text-black"
              >
                <div className="mt-5 flex justify-end">
                  <button
                    className="hover:bg-red-500 hover:text-white p-2 active:scale-90 hover:rounded-2xl"
                    onClick={() => {
                      dele(index);
                    }}
                  >
                    <X size={16} strokeWidth={6} />
                  </button>
                </div>

                <h2 className="max-h-14 overflow-hidden  text-xl font-bold leading-tight wrap:anywher]">
                  {task.title}
                </h2>
                <p className="mt-2 text-xs max-h-28 mb-2 overflow-y-auto whitespace-pre-wrap  text-gray-700 wrap:anywhere scrollbar-thumb-black">
                  {task.Details}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
