import React, { useEffect, useRef, useState } from 'react'
import List from './Components/List'
import axios from 'axios'

const App = () => {

  const listRef = useRef({})
  const [list, setList] = useState([])

  // GET ALL LISTS
  const getAllList = async () => {
    try {

      const res = await axios.get(
        'http://localhost:3000/api/lists'
      )

      setList(res.data.List)

    } catch (error) {
      console.log("Error fetching list:", error)
    }
  }

  useEffect(() => {
    getAllList()
  }, [])


  // CREATE
  const handleFormSubmit = async (e) => {
    e.preventDefault()

    const obj = {
      name: listRef.current.name.value,
      description: listRef.current.description.value
    }

    try {

      const res = await axios.post(
        'http://localhost:3000/api/lists/create',
        obj
      )

      console.log(res.data)

      await getAllList()

      e.target.reset()

      alert("List Created")

    } catch (error) {
      console.log("Error creating:", error)
    }
  }


  // UPDATE
  const handleFormUpdate = async (id) => {
    try {

      const updatedData = {
        name: "Updated Task",
        description: "Updated Description"
      }

      const res = await axios.put(
        `http://localhost:3000/api/lists/update/${id}`,
        updatedData
      )

      console.log(res.data)

      alert("List Updated")

      await getAllList()

    } catch (error) {
      console.log("Error updating:", error)
    }
  }


  // DELETE
  const handleFormDelete = async (id) => {
    try {

      const res = await axios.delete(
        `http://localhost:3000/api/lists/delete/${id}`
      )

      console.log(res.data)

      alert("List Deleted")

      await getAllList()

    } catch (error) {
      console.log("Error deleting:", error)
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
          ref={(e) => (listRef.current.name = e)}
          className='p-3 border-2 border-black rounded'
          type='text'
          placeholder='Name'
        />

        <textarea
          ref={(e) => (listRef.current.description = e)}
          className='p-3 border-2 border-black rounded'
          placeholder='Enter Description'
        />

        <button
          type="submit"
          className='p-4 bg-blue-400 text-white rounded'
        >
          Create
        </button>

      </form>


      <div className='flex flex-col gap-3 w-[40%]'>

        {list?.map((elem) => (
          <List
            key={elem._id}
            list={elem}
            handleFormUpdate={handleFormUpdate}
            handleFormDelete={handleFormDelete}
          />
        ))}

      </div>

    </div>
  )
}

export default App