import { useEffect, useRef, useState } from 'react'
import { readJSON, writeJSON } from '../services/storage'

/**
 * Generic custom hook: state ที่ persist อัตโนมัติลง localStorage
 *
 * Pattern เดียวกับ useState ทุกประการ คือ return [value, setValue]
 * ใครเรียกใช้แทบไม่ต้องรู้ว่ามี localStorage อยู่
 *
 * @param {string} key
 * @param {any} initialValue
 * @returns {[any, (next: any | ((prev: any) => any)) => void]}
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readJSON(key, initialValue))

  // เก็บ key ปัจจุบันไว้กัน effect รันสองครั้งซ้อน
  // (เผื่อ caller เปลี่ยน key ระหว่าง render)
  const keyRef = useRef(key)

  useEffect(() => {
    if (keyRef.current !== key) {
      keyRef.current = key
    }
    writeJSON(key, value)
  }, [key, value])

  return [value, setValue]
}
