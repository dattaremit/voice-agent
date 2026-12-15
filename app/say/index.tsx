"use client"
import {useEffect} from 'react'


export default function Say() {

    useEffect(()=>{
        console.log(process.env.ANTHROPIC_API_KEY)
    },[])

  return (
    <div>
        <h1>Sample Page</h1>
    </div>
  );
}