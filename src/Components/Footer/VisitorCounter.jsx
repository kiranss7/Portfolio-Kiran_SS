import { useEffect, useState } from 'react'
import { FiEye } from 'react-icons/fi'
import './VisitorCounter.css'

const NAMESPACE = 'portfolio-kiran-ss.vercel.app'
const COUNTER_KEY = 'visits'
const API_BASE = 'https://abacus.jasoncameron.dev'
const STORAGE_KEY = 'portfolio_visited_timestamp'
const VISIT_TTL_MS = 24 * 60 * 60 * 1000 // 24 hours
const numberFormatter = new Intl.NumberFormat('en-US')

let pendingVisitSync = null

async function fetchCounter(action) {
    const response = await fetch(`${API_BASE}/${action}/${NAMESPACE}/${COUNTER_KEY}`)
    if (!response.ok) {
        const err = new Error(`Counter request failed with status ${response.status}`)
        err.status = response.status
        throw err
    }
    const data = await response.json()
    const count = Number(data?.value)
    if (!Number.isFinite(count)) {
        throw new Error('Invalid counter payload')
    }
    return count
}

async function syncVisitCount() {
    const now = Date.now()
    let shouldIncrement = true
    let previousTimestamp = null

    try {
        previousTimestamp = window.localStorage.getItem(STORAGE_KEY)
        if (previousTimestamp !== null) {
            const elapsed = now - Number(previousTimestamp)
            if (Number.isFinite(elapsed) && elapsed >= 0 && elapsed < VISIT_TTL_MS) {
                shouldIncrement = false
            }
        }
        if (shouldIncrement) {
            window.localStorage.setItem(STORAGE_KEY, String(now))
        }
    } catch {
        // Fall back to read-only if browser storage is restricted
        shouldIncrement = false
    }

    if (shouldIncrement) {
        try {
            return await fetchCounter('hit')
        } catch (err) {
            try {
                if (previousTimestamp !== null) {
                    window.localStorage.setItem(STORAGE_KEY, previousTimestamp)
                } else {
                    window.localStorage.removeItem(STORAGE_KEY)
                }
            } catch {
                // Ignore storage rollback errors
            }
            throw err
        }
    }

    try {
        return await fetchCounter('get')
    } catch (err) {
        // If counter doesn't exist yet on first read, initialize via hit
        if (err?.status === 404) {
            return await fetchCounter('hit')
        }
        throw err
    }
}

const VisitorCounter = () => {
    const [status, setStatus] = useState('loading')
    const [visits, setVisits] = useState(null)

    useEffect(() => {
        let isMounted = true

        if (!pendingVisitSync) {
            pendingVisitSync = syncVisitCount().catch((err) => {
                pendingVisitSync = null
                throw err
            })
        }

        pendingVisitSync
            .then((count) => {
                if (!isMounted) return
                setVisits(count)
                setStatus('ready')
            })
            .catch((err) => {
                if (import.meta.env.DEV) {
                    console.warn('Failed to load visit count:', err)
                }
                if (isMounted) {
                    setStatus('error')
                }
            })

        return () => {
            isMounted = false
        }
    }, [])

    if (status === 'error') {
        return null
    }

    return (
        <div
            className="visitor-counter"
            aria-live="polite"
            aria-label={
                status === 'ready' && visits !== null
                    ? `${numberFormatter.format(visits)} portfolio visits`
                    : 'Loading portfolio visit count'
            }
        >
            <FiEye className="counter-icon" aria-hidden="true" />
            {status === 'loading' ? (
                <span className="visitor-counter-loading">Loading visits...</span>
            ) : (
                <span>
                    <strong className="visitor-counter-count">
                        {numberFormatter.format(visits)}
                    </strong>{' '}
                    {visits === 1 ? 'Visit' : 'Visits'}
                </span>
            )}
        </div>
    )
}

export default VisitorCounter
