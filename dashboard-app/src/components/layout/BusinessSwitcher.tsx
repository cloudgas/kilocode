import React, { useState, useRef, useEffect, useMemo } from 'react'
import { useStore } from '@/store'

export interface BusinessSwitcherProps {
  className?: string
}

export const BusinessSwitcher = React.memo<BusinessSwitcherProps>(({ className = '' }) => {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  
  const businessId = useStore(state => state.businessId)
  const availableBusinesses = useStore(state => state.availableBusinesses)
  const switchBusiness = useStore(state => state.switchBusiness)

  const currentBusiness = useMemo(() => {
    return availableBusinesses.find(b => b.id === businessId)
  }, [availableBusinesses, businessId])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSelect = (id: string) => {
    switchBusiness(id)
    setIsOpen(false)
  }

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {currentBusiness?.logo && (
          <img
            src={currentBusiness.logo}
            alt={currentBusiness.name}
            className="w-6 h-6 rounded-full object-cover"
          />
        )}
        <span className="text-sm font-medium text-gray-700">
          {currentBusiness?.name || 'Select Business'}
        </span>
        <svg
          className={`w-4 h-4 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-md shadow-lg z-10 max-h-60 overflow-y-auto">
          {availableBusinesses.map((business) => (
            <button
              key={business.id}
              onClick={() => handleSelect(business.id)}
              className={`flex items-center w-full px-3 py-2 text-left text-sm hover:bg-gray-100 transition-colors ${
                business.id === businessId ? 'bg-blue-50 text-blue-700' : 'text-gray-700'
              }`}
            >
              {business.logo && (
                <img
                  src={business.logo}
                  alt={business.name}
                  className="w-5 h-5 rounded-full mr-2 object-cover"
                />
              )}
              <span>{business.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
})

BusinessSwitcher.displayName = 'BusinessSwitcher'