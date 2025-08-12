import React, {useState} from 'react'
import API from '../api'
import CategorizeEditor from '../widgets/CategorizeEditor'
import ClozeEditor from '../widgets/ClozeEditor'
import ComprehensionEditor from '../widgets/ComprehensionEditor'

export default function Builder(){
  const [title, setTitle] = useState('Untitled Form')
  const [questions, setQuestions] = useState([])

  function addQuestion(type){
    const q = { id: Date.now().toString(), type, prompt: '', ...(type==='categorize'?{categories:[], items:[]}:{}), ...(type==='cloze'?{text:'', blanks:[]}:{}), ...(type==='comprehension'?{passage:'', mcqs:[]}:{}) }
    setQuestions(prev=>[...prev,q])
  }
  function updateQuestion(id, patch){
    setQuestions(prev=>prev.map(q=> q.id===id? {...q,...patch}:q ))
  }
  async function save(){
    try{
      const payload = { title, questions }
      const res = await API.post('/forms', payload)
      alert('Saved: ' + res.data._id)
    }catch(e){ console.error(e); alert('Save failed') }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Form Builder</h1>
      <div className="mb-4">
        <input value={title} onChange={e=>setTitle(e.target.value)} className="border p-2 w-full" />
      </div>

      <div className="mb-4 space-x-2">
        <button onClick={()=>addQuestion('categorize')} className="px-3 py-1 bg-sky-500 text-white rounded">Add Categorize</button>
        <button onClick={()=>addQuestion('cloze')} className="px-3 py-1 bg-rose-500 text-white rounded">Add Cloze</button>
        <button onClick={()=>addQuestion('comprehension')} className="px-3 py-1 bg-green-500 text-white rounded">Add Comprehension</button>
      </div>

      <div className="space-y-4">
        {questions.map(q=>{
          return (
            <div key={q.id} className="p-3 border rounded">
              <div className="mb-2"><strong>{q.type.toUpperCase()}</strong></div>
              {q.type==='categorize' && <CategorizeEditor data={q} onChange={(p)=>updateQuestion(q.id,p)}/>}
              {q.type==='cloze' && <ClozeEditor data={q} onChange={(p)=>updateQuestion(q.id,p)}/>}
              {q.type==='comprehension' && <ComprehensionEditor data={q} onChange={(p)=>updateQuestion(q.id,p)}/>}
            </div>
          )
        })}
      </div>

      <div className="mt-6">
        <button onClick={save} className="px-4 py-2 bg-indigo-600 text-white rounded">Save Form</button>
      </div>
    </div>
  )
}
