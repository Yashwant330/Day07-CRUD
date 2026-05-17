import React from 'react'

const List = ({ list ,handleFormUpdate,handleFormDelete}) => {
  return (
    <div className='flex m-auto flex-col gap-4 p-4 border-2 border-gray-500 rounded-xl'>
      <h1 className='text-2xl font-semibold'>
        {list.name}
      </h1>

      <p>{list.description}</p>
      <div className='flex w-full justify-between'>
        <button
        onClick={()=>{
          handleFormUpdate(list._id)
        }}
        className='border cursor-pointer w-[45%] px-2 py-2 rounded bg-yellow-500'>Update</button>
        <button onClick={()=>{
          handleFormDelete(list._id)
        }}  className='border cursor-pointer px-2 w-[45%] py-2 rounded bg-red-500'>Delete</button>
      </div>
    </div>
  )
}

export default List