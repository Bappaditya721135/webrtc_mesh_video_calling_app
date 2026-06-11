import React, { useEffect, useRef } from 'react'
import { socket } from "../services/socket"

const Call = () => {

    useEffect(() => {
        socket.on('connect', () => {
            console.log("socket is connected")
        })

        return () => {
            socket.off("connect")
        }
    }, [])
  return (
    <div>
      this is the call page
    </div>
  )
}

export default Call
