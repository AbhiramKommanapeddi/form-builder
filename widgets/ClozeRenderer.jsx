import React from 'react'

function parseAndRender(text){
  // convention: author wraps blanks as __word__
  const parts = []
  let idx=0
  const regex = /__(.+?)__/g
  let last=0
  let m
  while((m = regex.exec(text)) !== null){
    parts.push({type:'text', content:text.slice(last,m.index)})
    parts.push({type:'blank', content:m[1], id:'b'+(idx++)})
    last = regex.lastIndex
  }
  parts.push({type:'text', content:text.slice(last)})
  return parts
}

export default function ClozeRenderer({question}){
  const parts = parseAndRender(question.text || '')
  return (
    <div className="p-3 border rounded">
      <div className="mb-2">{question.prompt}</div>
      <div>
        {parts.map((p,i)=> p.type==='text'? <span key={i}>{p.content}</span> : <input key={i} placeholder={p.content} className="border-b mx-1" />)}
      </div>
    </div>
  )
}
