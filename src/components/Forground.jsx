import React, { useRef, useState } from "react"
import Cards from './Cards';

function Forground() {
    const ref = useRef(null);
    
    const data = [
        {
        description: "Ready-to-use HTML, CSS, and JavaScript boilerplate to kickstart your web projects quickly.", 
        fileSize:'1.2mb', 
        close: false, 
        tag:{isOpen: true, tagTitle: "Donwload Now", tagColor: "green"} 
    },
        {
        description: "Collection of reusable UI components built with React and Tailwind CSS. Save hours of development time.", 
        fileSize:'.5mb', 
        close: true, 
        tag:{isOpen: true, tagTitle: "Donwload Now", tagColor: "blue"} 
    },
        {
        description: "A curated list of my best web development projects including live demos and source code.", 
        fileSize:'3mb', 
        close: false, 
        tag:{isOpen: true, tagTitle: "Uplaod", tagColor: "green"} 
    },
    ];
    
  return (
    
     <div ref={ref} className='fixed top-0 left-0 flex gap-4 flex-wrap p-5 w-full h-full z-30' >
            {data.map((item, index) =>(
                <Cards key={index} data={item} referance={ref} />
            ))}
     </div>
  )
}

export default Forground