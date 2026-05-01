/**
 * Thin wrapper รอบ window.localStorage:
 * - JSON serialize/deserialize ให้อัตโนมัติ
 * - try/catch กัน QuotaExceededError และ JSON parse error
 * - Component / hook ไม่ต้องรู้ว่า data เก็บใน localStorage หรือ IndexedDB
 *   ถ้าวันหลังย้าย backend ก็แก้ไฟล์นี้ไฟล์เดียว
 */

export function readJSON(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    if (raw === null) return fallback
    return JSON.parse(raw)
  } catch (err) {
    console.warn(`[storage] read "${key}" failed:`, err)
    return fallback
  }
}

export function writeJSON(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch (err) {
    console.warn(`[storage] write "${key}" failed:`, err)
    return false
  }
}

export function remove(key) {
  try {
    window.localStorage.removeItem(key)
  } catch (err) {
    console.warn(`[storage] remove "${key}" failed:`, err)
  }
}
