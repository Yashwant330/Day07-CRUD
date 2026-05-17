import React, { useEffect, useRef, useState } from 'react'
import List from './Components/List'
import axios from 'axios'

const App = () => {

  const listRef = useRef({})
  const [list, setList] = useState([])

  // Fetch all lists
  const getAllList = async () => {
    try {
      let res = await axios.get(
        'http://localhost:3000/api/lists'
      )

      console.log(res.data)

      // backend returns { message:'...', List:[...] }
      setList(res.data.List)

    } catch (error) {
      console.log("error in get list", error)
    }
  }

  useEffect(() => {
    getAllList()
  }, [])

  // Form submit
  const handleFormSubmit = async (e) => {
    e.preventDefault()

    let obj = {
      name: listRef.current.name.value,
      description: listRef.current.description.value
    }

    try {

      let res = await axios.post(
        'http://localhost:3000/api/lists/create',
        obj
      )

      console.log(res.data)

      // refresh list after create
      getAllList()

      // clear form
      e.target.reset()

    } catch(error){
      console.log(error)
    }
  }


  const handleFormDelete = async (id) => {
  try {

    let res = await axios.delete(
      `http://localhost:3000/api/lists/delete/${id}`
    )

    console.log(res.data)

    alert("List Deleted")

    getAllList()

  } catch (error) {
    console.log("error in deleting API", error)
  }
}

  return (
    <div className='h-screen flex flex-col gap-5 items-center p-6'>

      <h1 className='text-4xl font-bold'>
        Todo List
      </h1>

      <form
        onSubmit={handleFormSubmit}
        className='border-2 p-8 rounded w-[40%] border-black flex flex-col gap-4'
      >

        <input
          ref={(e)=> (listRef.current.name = e)}
          className='p-3 border-2 border-black rounded'
          type='text'
          placeholder='Name'
        />

        <textarea
          ref={(e)=> (listRef.current.description = e)}
          className='p-3 border-2 border-black rounded'
          placeholder='Enter Description'
        />

        <button className='p-4 bg-blue-400 text-white rounded'>
          Create
        </button>

      </form>

      <div className='flex flex-col gap-3 w-[40%]'>

        {list?.map((elem)=>(
          <List
            key={elem._id}
            list={elem}
            handleFormDelete={handleFormDelete}
          />
        ))}

      </div>

    </div>
  )
}

export default App