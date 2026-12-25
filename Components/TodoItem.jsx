import React from 'react'

const TodoItem = ({id , title , description , complete, deleteTodo , mongoId , completeTodo}) => {
  return (
    <>
       <tr className="bg-neutral-primary border-b border-default">
        <th scope="row" className="px-6 py-4 font-medium text-heading whitespace-nowrap">
            {id}
        </th>
        <td className="px-6 py-4">
          {title}
        </td>
        <td className="px-6 py-4">
            {description}
        </td>
        <td className="px-6 py-4">
          {complete ? "Completed" :"Pending"}
        </td>
        <td className="px-6 py-4 flex gap-3">
            <button onClick={()=>deleteTodo(mongoId)} className='py-2 px-4 bg-red-500 text-white cursor-pointer'>Delete</button>
            <button onClick={()=>completeTodo(mongoId)} className='py-2 px-4 bg-green-500 text-white cursor-pointer'>Done</button>
        </td>
      </tr>
     
    </>
  )
}

export default TodoItem
