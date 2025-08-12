import React from 'react'

export default function ComprehensionRenderer({question}){
  return (
    <div className="p-3 border rounded">
      <div className="mb-2 font-medium">Passage</div>
      <div className="mb-4 text-sm">{question.passage}</div>
      <div className="space-y-3">
        {(question.mcqs||[]).map(m=>(
          <div key={m.id}>
            <div className="mb-1">{m.qtext}</div>
            <div className="space-y-1">
              {m.options.map((opt,idx)=>(
                <label key={idx} className="block"><input type="radio" name={m.id}/> {opt}</label>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
