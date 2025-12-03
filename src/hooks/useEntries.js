import { useState, useEffect } from 'react'
import {
    collection,
    query,
    where,
    orderBy,
    getDocs,
    addDoc,
    updateDoc,
    doc,
    getDoc,
    setDoc
} from 'firebase/firestore'
import { db } from '../firebase/config'
import { useAuth } from '../contexts/AuthContext'

export const useEntries = () => {
    const { currentUser } = useAuth()
    const [loading, setLoading] = useState(false)

    const saveDailyEntry = async (date, entry) => {
        if (!currentUser) return
        setLoading(true)
        try {
            const entryRef = doc(db, 'users', currentUser.uid, 'dailyEntries', date)
            await setDoc(entryRef, {
                ...entry,
                date,
                updatedAt: new Date()
            }, { merge: true })
        } catch (error) {
            console.error('Error saving daily entry:', error)
            throw error
        } finally {
            setLoading(false)
        }
    }

    const getDailyEntry = async (date) => {
        if (!currentUser) return null
        try {
            const entryRef = doc(db, 'users', currentUser.uid, 'dailyEntries', date)
            const docSnap = await getDoc(entryRef)
            return docSnap.exists() ? docSnap.data() : null
        } catch (error) {
            console.error('Error getting daily entry:', error)
            return null
        }
    }

    const getAllDailyEntries = async () => {
        if (!currentUser) return []
        try {
            const q = query(
                collection(db, 'users', currentUser.uid, 'dailyEntries'),
                orderBy('date', 'desc')
            )
            const querySnapshot = await getDocs(q)
            return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
        } catch (error) {
            console.error('Error getting entries:', error)
            return []
        }
    }

    const saveWeeklyReview = async (week, entry) => {
        if (!currentUser) return
        setLoading(true)
        try {
            const entryRef = doc(db, 'users', currentUser.uid, 'weeklyReviews', week)
            await setDoc(entryRef, {
                ...entry,
                week,
                updatedAt: new Date()
            }, { merge: true })
        } catch (error) {
            console.error('Error saving weekly review:', error)
            throw error
        } finally {
            setLoading(false)
        }
    }

    const getWeeklyReview = async (week) => {
        if (!currentUser) return null
        try {
            const entryRef = doc(db, 'users', currentUser.uid, 'weeklyReviews', week)
            const docSnap = await getDoc(entryRef)
            return docSnap.exists() ? docSnap.data() : null
        } catch (error) {
            console.error('Error getting weekly review:', error)
            return null
        }
    }

    const saveMonthlyReset = async (month, entry) => {
        if (!currentUser) return
        setLoading(true)
        try {
            const entryRef = doc(db, 'users', currentUser.uid, 'monthlyResets', month)
            await setDoc(entryRef, {
                ...entry,
                month,
                updatedAt: new Date()
            }, { merge: true })
        } catch (error) {
            console.error('Error saving monthly reset:', error)
            throw error
        } finally {
            setLoading(false)
        }
    }

    const getMonthlyReset = async (month) => {
        if (!currentUser) return null
        try {
            const entryRef = doc(db, 'users', currentUser.uid, 'monthlyResets', month)
            const docSnap = await getDoc(entryRef)
            return docSnap.exists() ? docSnap.data() : null
        } catch (error) {
            console.error('Error getting monthly reset:', error)
            return null
        }
    }

    return {
        saveDailyEntry,
        getDailyEntry,
        getAllDailyEntries,
        saveWeeklyReview,
        getWeeklyReview,
        saveMonthlyReset,
        getMonthlyReset,
        loading
    }
}

