import React from 'react'
import { Outlet } from "react-router-dom";
import Header from "../Lauout/Header";

const Baselayout = () => {
  return (
    <div className="min-h-screen w-full flex flex-col bg-white">

      <Header/>
      <main className="">
       <Outlet/> 
      </main>

      
    </div>
  )
}

export default Baselayout
