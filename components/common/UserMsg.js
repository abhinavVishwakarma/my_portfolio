import Image from 'next/image';
import React, { useEffect, useState } from 'react'
import { MdCheckCircle, MdReportGmailerrorred } from "react-icons/md";

const UserMsg = ({ message, code }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // trigger enter animation on next frame
    const id = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(id);
  }, []);

  let title = code == 400 ? "OOPS, Your are passing the wrong data" : "Thank you for your submission!"
  let message_body = code == 400 ? message : "We have received your message and will get back to you shortly."
  return (
    <div className={`transition-transform transition-opacity duration-300 ease-out transform ${visible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95'} ${code == 400 ? "bg-red-600": "bg-green-400"} flex items-center rounded-lg p-10`}>
      <div className='text-6xl p-4'>
        {code == 400 ? <MdReportGmailerrorred /> : <MdCheckCircle />}
      </div>
      <div>
        <h2 className="text-2xl">{title}</h2>
        <p className="text-lg">{message_body}</p>
      </div>
    </div>
  )
}

export default UserMsg
