import React from 'react'

function NavHeader() {
  return (
    <header className='text-center'>
        <h1 className='font-extrabold text-4xl bg-gradient-to-r from-purple-300 via-red-400 to-pink-500 text-transparent bg-clip-text' style={{filter : 'drop-shadow(0 0 10px rgba(235 70 150 0.7))'}} >AONEFACE | PREDICT YOUR FACE</h1>
        <p>Ramal bedasarkan foto selfie kalian</p>
    </header>
  )
}

export default NavHeader