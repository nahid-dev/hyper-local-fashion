'use client'
import { Button } from '../ui/button'
import { ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'

const GoToTopBtn = () => {
    const [showBtn, setShowBtn] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 100) {
                setShowBtn(true)
            } else {
                setShowBtn(false)
            }
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])
    const handleClick = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    }
    return (
        showBtn && <Button onClick={handleClick} className='fixed bottom-6 right-6 size-14 rounded-full bg-mabel-600 text-white transition-all duration-300 hover:scale-110 hover:bg-mabel-700 z-50'><ArrowUp className='size-6' /></Button>
    )
}

export default GoToTopBtn