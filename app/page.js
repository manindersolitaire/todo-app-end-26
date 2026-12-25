"use client";
import TodoItem from "@/Components/TodoItem";
import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";

export default function Home() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });
  const [todoData, setTodoData] = useState([])


  const fetchTodos = async () => {
    const response =  await axios.get('/api')
    setTodoData(response.data.todos)
  }

  const deleteTodo = async(id) => {
    const response = await axios.delete('/api', {
      params : {
        mongoId : id
      }
    })
    toast.success(response.data.msg)
    fetchTodos()
  }

  const completeTodo =  async(id) => {
    const response = await axios.put('/api', {}, {
      params : {
        mongoId : id
      }
    })
    toast.success(response.data.msg)
    fetchTodos()
  }
  const onChangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setFormData((form) => ({ ...form, [name]: value }));
    console.log(formData);
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("/api", formData);
      toast.success(response.data.msg);
      setFormData({
        title: "",
        description: "",
      });
      fetchTodos()
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(()=>{
    fetchTodos()
  },[])
  return (
    <>
      <ToastContainer />
      <form
        onSubmit={onSubmitHandler}
        className="flex items-start flex-col gap-2 w-[80%] max-w-[600px] mt-24 mx-auto"
      >
        <input
          type="text"
          className="px-3 py-2 border-2 w-full"
          name="title"
          placeholder="Enter Title"
          value={formData.title}
          onChange={onChangeHandler}
        />
        <textarea
          name="description"
          className="px-3 py-2 border-2 w-full"
          placeholder="Enter Description"
          id=""
          cols="30"
          rows="10"
          value={formData.description}
          onChange={onChangeHandler}
        ></textarea>
        <button
          type="submit"
          className="bg-orange-600 py-3 px-11 text-white rounded-2xl"
        >
          Add Todo
        </button>
      </form>

      <div className="relative overflow-x-auto mt-20 w-[60%] mx-auto">
        <table className="w-full text-sm text-left rtl:text-right text-body">
          <thead className="text-sm text-body bg-neutral-secondary-soft border-b rounded-base border-default">
            <tr>
              <th scope="col" className="px-6 py-3 font-medium">
                Id
              </th>
              <th scope="col" className="px-6 py-3 font-medium">
                Title
              </th>
              <th scope="col" className="px-6 py-3 font-medium">
                Description
              </th>
              <th scope="col" className="px-6 py-3 font-medium">
                Status
              </th>
              <th scope="col" className="px-6 py-3 font-medium">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
              {todoData.map((item, index)=>{
                return <TodoItem key={index} title = {item.title} description = {item.description} id ={index+1} complete = {item.isCompleted} deleteTodo = {deleteTodo} mongoId= {item._id} completeTodo= {completeTodo}/>
              })}
          </tbody>
        </table>
      </div>
    </>
  );
}
