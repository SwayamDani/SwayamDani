import { useState } from 'react'

/** Contact form state plus submission to Formspree. Status: idle, sending, sent, error. */
export function useContactForm(empty, onSent) {
  const [formData, setFormData] = useState(empty)
  const [status, setStatus] = useState('idle')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('https://formspree.io/f/myzezqdg', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (!res.ok) throw new Error('Failed to submit')
      setStatus('sent')
      setFormData(empty)
      onSent?.()
    } catch {
      setStatus('error')
    }
  }

  return { formData, status, setStatus, handleChange, handleSubmit }
}
