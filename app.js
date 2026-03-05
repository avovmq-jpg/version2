
let customers=[]
let visits=[]
let todayRoute=[]

async function loadData(){
 const res=await fetch('data.json')
 const d=await res.json()
 customers=d.customers
 renderCustomers()
 populateDropdown()
}

function renderCustomers(){
 const q=document.getElementById('search').value?.toLowerCase()||''
 const list=document.getElementById('customerList')
 list.innerHTML=''
 customers.filter(c=>c.name.toLowerCase().includes(q))
 .forEach(c=>{
   const div=document.createElement('div')
   div.className='customer'
   div.textContent=c.name+' - '+(c.suburb||'')
   list.appendChild(div)
 })
}

function populateDropdown(){
 const sel=document.getElementById('visitCustomer')
 sel.innerHTML=''
 customers.forEach(c=>{
  const o=document.createElement('option')
  o.value=c.name
  o.textContent=c.name
  sel.appendChild(o)
 })
}

function generateToday(){
 todayRoute=[]
 const shuffled=[...customers].sort(()=>0.5-Math.random())
 todayRoute=shuffled.slice(0,20)
 const list=document.getElementById('todayList')
 list.innerHTML=''
 todayRoute.forEach(c=>{
   const div=document.createElement('div')
   div.className='todayItem'
   div.textContent=c.name+' ('+(c.suburb||'')+')'
   list.appendChild(div)
 })
}

function saveVisit(){
 const cust=document.getElementById('visitCustomer').value
 const notes=document.getElementById('visitNotes').value
 const v={customer:cust,notes:notes,date:new Date().toISOString()}
 visits.push(v)
 localStorage.setItem('visits',JSON.stringify(visits))
 renderVisits()
}

function renderVisits(){
 const list=document.getElementById('visits')
 list.innerHTML=''
 visits.slice().reverse().forEach(v=>{
  const div=document.createElement('div')
  div.textContent=v.customer+' '+new Date(v.date).toLocaleDateString()+' - '+v.notes
  list.appendChild(div)
 })
}

function exportData(){
 const blob=new Blob([JSON.stringify({customers,visits},null,2)],{type:'application/json'})
 const a=document.createElement('a')
 a.href=URL.createObjectURL(blob)
 a.download='route_tracker_export.json'
 a.click()
}

function importData(file){
 const r=new FileReader()
 r.onload=()=>{
  const d=JSON.parse(r.result)
  customers=d.customers||customers
  visits=d.visits||visits
  renderCustomers()
  populateDropdown()
  renderVisits()
 }
 r.readAsText(file)
}

document.getElementById('search').addEventListener('input',renderCustomers)
document.getElementById('generateToday').onclick=generateToday
document.getElementById('saveVisit').onclick=saveVisit
document.getElementById('exportBtn').onclick=exportData
document.getElementById('importFile').onchange=e=>importData(e.target.files[0])

visits=JSON.parse(localStorage.getItem('visits')||'[]')
loadData()
renderVisits()
