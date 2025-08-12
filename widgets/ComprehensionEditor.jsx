import React from 'react'

export default function ComprehensionEditor({data, onChange}){
  const { passage='', mcqs=[] } = data
  function setPassage(v){ onChange({ passage: v }) }
  function addMcq(){ const id = Date.now().toString(); onChange({ mcqs: [...mcqs, {id, qtext:'Question', options:['A','B','C','D'], correct:0}] }) }
  function updateMcq(idx, patch){ const next = mcqs.map((m,i)=> i===idx? {...m,...patch}:m ); onChange({ mcqs: next }) }
  return (
    <div>
      <textarea value={passage} onChange={e=>setPassage(e.target.value)} className="border p-2 w-full" rows={4} placeholder="Passage"/>
      <div className="mt-2">
        <strong>MCQs</strong>
        {mcqs.map((m,idx)=>(
          <div key={m.id} className="p-2 border rounded mt-2">
            <input value={m.qtext} onChange={e=>updateMcq(idx,{qtext:e.target.value})} className="border p-1 w-full mb-1"/>
            {m.options.map((opt,i)=>(
              <div key={i} className="flex gap-2 items-center">
                <input value={opt} onChange={e=>{ const ops = [...m.options]; ops[i]=e.target.value; updateMcq(idx,{options:ops}) }} className="border p-1 flex-1"/>
                <label className="text-sm">Correct <input type="radio" name={'correct-'+m.id} checked={m.correct===i} onChange={()=>updateMcq(idx,{correct:i})} /></label>
              </div>
            ))}
          </div>
        ))}
        <button onClick={addMcq} className="mt-2 px-2 py-1 bg-gray-200 rounded">Add MCQ</button>
      </div>
    </div>
  )
}
