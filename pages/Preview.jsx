import React, {useEffect, useState} from 'react'
import API from '../api'
import { useParams } from 'react-router-dom'
import CategorizeRenderer from '../widgets/CategorizeRenderer'
import ClozeRenderer from '../widgets/ClozeRenderer'
import ComprehensionRenderer from '../widgets/ComprehensionRenderer'

export default function Preview(){
  const { id } = useParams()
  const [form, setForm] = useState(null)

  useEffect(()=>{
    async function load(){
      try{
        if(!id) return
        const res = await API.get('/forms/' + id)
        setForm(res.data)
      }catch(e){ console.error(e) }
    }
    load()
  },[id])

  if(!id) return <div>Provide form id in URL like /preview/FORM_ID</div>
  if(!form) return <div>Loading...</div>

  const onSubmit = async (answers)=>{
    await API.post(`/forms/${form._id}/responses`, { answers })
    alert('Submitted')
  }

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">{form.title}</h1>
      <div className="space-y-6">
        {form.questions.map(q=>{
          if(q.type==='categorize') return <CategorizeRenderer key={q.id} question={q}/>
          if(q.type==='cloze') return <ClozeRenderer key={q.id} question={q}/>
          if(q.type==='comprehension') return <ComprehensionRenderer key={q.id} question={q}/>
          return null
        })}
      </div>
      <div className="mt-6">
        <button onClick={()=>onSubmit([])} className="px-4 py-2 bg-emerald-600 text-white rounded">Submit (demo)</button>
      </div>
    </div>
  )
}
