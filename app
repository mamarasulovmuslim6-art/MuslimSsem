// app/admin/page.tsx
"use client"

import { useState, useEffect } from 'react'

// Airtable sozlamalari
const AIRTABLE_API_KEY = "patQhMMTXai9HtXCy.af5a8007a72909beedbcd93b5349b6fb87d3d1f269405f5e4b65d6766086960c"
const AIRTABLE_BASE_ID = "patQhMMTXai9HtXCy"

export default function AdminPage() {
  const [groups, setGroups] = useState([])
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  
  // Guruh qo'shish formasi
  const [newGroup, setNewGroup] = useState({ 
    name: '', 
    level: 'Boshlang\'ich', 
    time: '', 
    room: '' 
  })
  
  // O'quvchi qo'shish formasi
  const [newStudent, setNewStudent] = useState({ 
    name: '', 
    groupId: '', 
    phone: '', 
    score: 0 
  })

  // Ma'lumotlarni yuklash
  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    try {
      // Guruhlarni olish
      const groupsRes = await fetch(`https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/Guruhlar`, {
        headers: {
          'Authorization': `Bearer ${AIRTABLE_API_KEY}`
        }
      })
      const groupsData = await groupsRes.json()
      setGroups(groupsData.records || [])

      // O'quvchilarni olish
      const studentsRes = await fetch(`https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/O'quvchilar`, {
        headers: {
          'Authorization': `Bearer ${AIRTABLE_API_KEY}`
        }
      })
      const studentsData = await studentsRes.json()
      setStudents(studentsData.records || [])
    } catch (error) {
      console.error('Xatolik:', error)
    }
    setLoading(false)
  }

  // Yangi guruh qo'shish
  const addGroup = async () => {
    try {
      const response = await fetch(`https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/Guruhlar`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${AIRTABLE_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          records: [
            {
              fields: {
                "Guruh nomi": newGroup.name,
                "Darajasi": newGroup.level,
                "Dars vaqti": newGroup.time,
                "Xona": newGroup.room
              }
            }
          ]
        })
      })
      
      if (response.ok) {
        alert('Guruh qo\'shildi!')
        setNewGroup({ name: '', level: 'Boshlang\'ich', time: '', room: '' })
        fetchData() // Ma'lumotlarni qayta yuklash
      }
    } catch (error) {
      alert('Xatolik yuz berdi')
    }
  }

  // Yangi o'quvchi qo'shish
  const addStudent = async () => {
    try {
      const response = await fetch(`https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/O'quvchilar`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${AIRTABLE_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          records: [
            {
              fields: {
                "F.I.Sh.": newStudent.name,
                "Guruhi": [newStudent.groupId],
                "Telefon": newStudent.phone,
                "Ball": parseInt(newStudent.score)
              }
            }
          ]
        })
      })
      
      if (response.ok) {
        alert('O\'quvchi qo\'shildi!')
        setNewStudent({ name: '', groupId: '', phone: '', score: 0 })
        fetchData()
      }
    } catch (error) {
      alert('Xatolik yuz berdi')
    }
  }

  // O'quvchini o'chirish
  const deleteStudent = async (studentId) => {
    if (confirm('Haqiqatan ham o\'chirmoqchimisiz?')) {
      try {
        await fetch(`https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/O'quvchilar/${studentId}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${AIRTABLE_API_KEY}`
          }
        })
        fetchData()
      } catch (error) {
        alert('O\'chirishda xatolik')
      }
    }
  }

  // Ballni yangilash
  const updateScore = async (studentId, newScore) => {
    try {
      await fetch(`https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/O'quvchilar/${studentId}`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${AIRTABLE_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          fields: {
            "Ball": parseInt(newScore)
          }
        })
      })
      fetchData()
    } catch (error) {
      alert('Yangilashda xatolik')
    }
  }

  if (loading) {
    return <div className="p-8 text-center">Yuklanmoqda...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Sarlavha */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin panel</h1>
          <a href="/" className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">
            Saytga qaytish
          </a>
        </div>

        {/* Statistika kartalari */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-sm text-gray-500">Jami guruhlar</h3>
            <p className="text-3xl font-bold">{groups.length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-sm text-gray-500">Jami o'quvchilar</h3>
            <p className="text-3xl font-bold">{students.length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-sm text-gray-500">O'rtacha ball</h3>
            <p className="text-3xl font-bold">
              {Math.round(students.reduce((sum, s) => sum + (s.fields.Ball || 0), 0) / students.length || 0)}%
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-sm text-gray-500">A'lochilar</h3>
            <p className="text-3xl font-bold text-green-600">
              {students.filter(s => (s.fields.Ball || 0) >= 90).length}
            </p>
          </div>
        </div>

        {/* Guruh qo'shish formasi */}
        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <span className="bg-blue-100 text-blue-800 w-8 h-8 rounded-full inline-flex items-center justify-center mr-2">1</span>
            Yangi guruh qo'shish
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input 
              className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="Guruh nomi (masalan: Koreys tili 1-guruh)"
              value={newGroup.name}
              onChange={(e) => setNewGroup({...newGroup, name: e.target.value})}
            />
            <select 
              className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500"
              value={newGroup.level}
              onChange={(e) => setNewGroup({...newGroup, level: e.target.value})}
            >
              <option>Boshlang'ich</option>
              <option>O'rta</option>
              <option>Ilg'or</option>
            </select>
            <input 
              className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="Dars vaqti (masalan: Dush 15:00)"
              value={newGroup.time}
              onChange={(e) => setNewGroup({...newGroup, time: e.target.value})}
            />
            <input 
              className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="Xona (masalan: 101)"
              value={newGroup.room}
              onChange={(e) => setNewGroup({...newGroup, room: e.target.value})}
            />
          </div>
          <button 
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition"
            onClick={addGroup}
          >
            + Guruh qo'shish
          </button>
        </div>

        {/* O'quvchi qo'shish formasi */}
        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <span className="bg-green-100 text-green-800 w-8 h-8 rounded-full inline-flex items-center justify-center mr-2">2</span>
            Yangi o'quvchi qo'shish
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input 
              className="border p-3 rounded-lg focus:ring-2 focus:ring-green-500"
              placeholder="F.I.Sh. (masalan: Karimov Aziz)"
              value={newStudent.name}
              onChange={(e) => setNewStudent({...newStudent, name: e.target.value})}
            />
            <select 
              className="border p-3 rounded-lg focus:ring-2 focus:ring-green-500"
              value={newStudent.groupId}
              onChange={(e) => setNewStudent({...newStudent, groupId: e.target.value})}
            >
              <option value="">Guruh tanlang</option>
              {groups.map(g => (
                <option key={g.id} value={g.id}>
                  {g.fields["Guruh nomi"]}
                </option>
              ))}
            </select>
            <input 
              className="border p-3 rounded-lg focus:ring-2 focus:ring-green-500"
              placeholder="Telefon (masalan: +998901234567)"
              value={newStudent.phone}
              onChange={(e) => setNewStudent({...newStudent, phone: e.target.value})}
            />
            <input 
              className="border p-3 rounded-lg focus:ring-2 focus:ring-green-500"
              placeholder="Ball (0-100)"
              type="number"
              min="0"
              max="100"
              value={newStudent.score}
              onChange={(e) => setNewStudent({...newStudent, score: e.target.value})}
            />
          </div>
          <button 
            className="mt-4 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition"
            onClick={addStudent}
          >
            + O'quvchi qo'shish
          </button>
        </div>

        {/* Mavjud guruhlar ro'yxati */}
        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <h2 className="text-xl font-semibold mb-4">Mavjud guruhlar</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {groups.map(group => (
              <div key={group.id} className="border rounded-lg p-4 hover:shadow-md transition">
                <h3 className="font-bold text-lg">{group.fields["Guruh nomi"]}</h3>
                <p className="text-sm text-gray-600">Daraja: {group.fields["Darajasi"]}</p>
                <p className="text-sm text-gray-600">Vaqt: {group.fields["Dars vaqti"]}</p>
                <p className="text-sm text-gray-600">Xona: {group.fields["Xona"]}</p>
                <p className="text-sm font-semibold mt-2">
                  O'quvchilar: {students.filter(s => s.fields["Guruhi"]?.[0] === group.id).length}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* O'quvchilar ro'yxati */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">O'quvchilar ro'yxati</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-3 text-left">F.I.Sh.</th>
                  <th className="p-3 text-left">Guruh</th>
                  <th className="p-3 text-left">Telefon</th>
                  <th className="p-3 text-left">Ball</th>
                  <th className="p-3 text-left">Amallar</th>
                </tr>
              </thead>
              <tbody>
                {students.map(student => {
                  const group = groups.find(g => g.id === student.fields["Guruhi"]?.[0])
                  return (
                    <tr key={student.id} className="border-b hover:bg-gray-50">
                      <td className="p-3">{student.fields["F.I.Sh."]}</td>
                      <td className="p-3">{group?.fields["Guruh nomi"] || 'Noma\'lum'}</td>
                      <td className="p-3">{student.fields["Telefon"]}</td>
                      <td className="p-3">
                        <input 
                          type="number"
                          className="w-20 border p-1 rounded"
                          value={student.fields["Ball"] || 0}
                          onChange={(e) => updateScore(student.id, e.target.value)}
                        />
                      </td>
                      <td className="p-3">
                        <button 
                          className="text-red-600 hover:text-red-800"
                          onClick={() => deleteStudent(student.id)}
                        >
                          O'chirish
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
