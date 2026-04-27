import { useState } from "react";
const App = () => {

  const [title , setTitle] = useState('')
  const[Details , setDetails] = useState('')

  const [task , setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault();

    const copyTask = [...task];


    copyTask.push({title, Details})

    setTask(copyTask);

    setTitle('');
    setDetails('')
  }

  const deleteNote = (idx)=>{
    const copyTask = [...task]
    
    copyTask.splice(idx,1);
    setTask(copyTask);
  }

  return (
    <div className='h-screen lg:flex bg-black text-white '>
      <form onSubmit={(e) => {
        submitHandler(e);
      }}
        className='flex gap-4 lg:w-1/2 flex-col items-start p-10 '>

        <h1 className="text-4xl font-bold">Add Notes</h1>
        
        {/** This is for Title */}
        <input
          type="text"
          placeholder="Enter Notes Heading"
          className='px-5 w-full py-2 border-2 outline-none rounded'
          value={title}
          onChange={(e)=>{
            setTitle(e.target.value)

          }}
        />
          {/** This is for Details */}
        <textarea
          className='px-5 w-full h-32 py-2 border-2 outline-none rounded'
          placeholder='Write Details'
          value={Details}
          onChange={(e)=>{
            setDetails(e.target.value);
          }}
          >

        </textarea>

        <button className='bg-white w-full text-black px-5 py-2 rounded'>
          Add Note
        </button>


      </form>

      <div className=" lg:w-1/2 bg-gray-900 lg:border-l-2 p-10">

        <h1 className="text-3xl font-bold">Your Notes</h1>

        <div className="flex  flex-wrap gap-5 items-start justify-start mt-5 h-full overflow-auto">
          {task.map(function(elem,idx){

            return <div key={idx} className=" flex justify-between flex-col items-start relative h-52 w-40 bg-cover rounded-xl text-black pt-9 pb-4 px-4 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]">
              <div className="overflow-auto">
                <h3 className='leading-tight text-lg font-bold'>{elem.title}</h3>
                <p className='mt-2 leading-tight text-xs font-semibold  text-gray-600'>{elem.Details}</p>
              </div>

              <button onClick={() => {
                deleteNote(idx);
              }} className='w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white'>Delete</button>
            </div>
          })}
          
        </div>

      </div>
    </div>

  )
}

export default App