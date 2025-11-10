import React, { useState } from 'react'

const Couinter = () => {
    const pul = 500
    const [puljon, pulChange] = useState(500)
    return (
        <div>
            <h1 className='font-bold text-4xl m-10'>Counter</h1>
            <div className="flex gap-5 items-center m-10">
                <button onClick={() => pulChange(puljon - 1)} className='w-[79px] h-[40px] bg-[#D9D9D9] rounded-4xl' >-</button>
                <button className='font-bold text-3xl '>{puljon}</button>
                <button onClick={() => pulChange(puljon + 1)} className='w-[79px] h-[40px] bg-[#D9D9D9] rounded-4xl'>+</button>
            </div>
        </div>
    )
}

export default Couinter