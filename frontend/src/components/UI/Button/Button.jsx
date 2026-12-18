import React from 'react'

const Button = ({children,type='button',loading=false,disabled=false,onClick}) => {
  return (
    <button className="w-full text-[0.8rem] sm:text-sm
     rounded-xl bg-indigo-600 px-4 py-2 sm:px-5 sm:py-2
     text-white
     font-semibold transition
     cursor-pointer
      hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60">
      {loading ? 'Please wait...':children}
    </button>
  )
}

export default Button
