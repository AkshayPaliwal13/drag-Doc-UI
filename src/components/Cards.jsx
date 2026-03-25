import React from 'react'
import { FaFileAlt } from "react-icons/fa";
import { MdDescription, MdOutlineFileDownload } from "react-icons/md";
import { RxCross2 } from "react-icons/rx";
import { motion, scale, useSpring } from "framer-motion"

function Cards({data, referance}) {
  return (
    <motion.div drag dragConstraints={referance} whileDrag={{scale:1.2, boxShadow: "0px 10px 20px rgb(109,207,246,0.4)"}} dragTransition={{
    bounceStiffness: 600,
    bounceDamping: 10
  }} className='cards relative w-54 h-72 rounded-4xl bg-[#1e293b] border border-[#334155] overflow-hidden p-5 '>
        <FaFileAlt className='text-gray-400  ' size={40} />
        <p className='text-sm mt-5 font-semibold text-gray-300 leading-tight'>{data.description}</p>
        <div className="footer absolute bottom-0 left-0 w-full">
            <div className='flex justify-between items-center px-5 py-3 mb-3'>
                <h5 className='text-gray-200  '>{data.fileSize}</h5>
                <div className='w-7 h-7 bg-blue-600 text-white rounded-full flex justify-center items-center text-xl'>
                    {data.close ? <RxCross2 /> :  <MdOutlineFileDownload />}
                </div>
            </div>
            {data.tag.isOpen ?(<div className={`tag w-full py-3 ${data.tag.tagColor === "blue" ?" bg-blue-600" : "bg-green-600"} flex justify-center items-center text-black`}>
               <h3 className='text-s font-semibold'>{data.tag.tagTitle}</h3>
            </div>) 
            :null }
            
        </div>
    </motion.div>
  )
}

export default Cards