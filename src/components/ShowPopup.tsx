'use client'

import { useLocale } from 'next-intl'
import React, { useEffect, useState } from 'react'
import ModalEmail from './ModalEmail'
import { handleLoginFlow } from '@/lib/utils'

const ShowPopup = () => {
  const [locale] = [useLocale()]

  const [isOpen, setIsOpen] = useState<boolean>()

  useEffect(() => {
    // Seletor com elementos que não incluem o botão com a classe 'no-popup'
    const triggers = document.querySelectorAll(
      `button:not(.submit):not(.no-popup), .carousel-item, .job-item${
        locale !== 'pt' ? ' , ul li a' : ' , .trigger-modal'
      }`
    )

    if (triggers.length) {
      triggers.forEach(el => {
        el.addEventListener('click', e => {
          // Verificar se o clique foi em um elemento com a classe 'no-popup'
          if ((el as HTMLElement).classList.contains('no-popup')) {
            return // Ignora o clique neste elemento
          }

          if (locale === 'pt') {
            handleLoginFlow('#login')
          } else {
            setIsOpen(true)

            if (el.tagName.toLowerCase() === 'a') e.preventDefault()
          }
        })
      })
    }

    // Cleanup: remover os event listeners ao desmontar o componente
    return () => {
      triggers.forEach(el => {
        el.removeEventListener('click', () => {})
      })
    }
  }, [locale])

  return isOpen && <ModalEmail isOpen={setIsOpen} />
}

export default ShowPopup
