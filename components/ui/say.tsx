"use client"
import {useEffect, useState} from 'react'


export default function Say() {
  const [key, setKey] = useState("")

    useEffect(()=>{
        setKey(process.env.ANTHROPIC_API_KE!)
    },[])

  return (
    <div>
        <h1>Sample Page {key}</h1>
    </div>
  );
}