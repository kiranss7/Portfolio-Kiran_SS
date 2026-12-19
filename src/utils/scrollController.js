let programmaticScrolling = false
let activeScrollToken = 0
let activeTargetId = null
const listeners = new Set()

export function isProgrammaticScrolling() {
    return programmaticScrolling
}

export function subscribeProgrammaticScroll(listener) {
    listeners.add(listener)
    return () => {
        listeners.delete(listener)
    }
}

export function setProgrammaticScrolling(active, targetId = null) {
    if (active) {
        activeTargetId = targetId
    }
    const resolvedTarget = active ? targetId : activeTargetId
    if (!active) {
        activeTargetId = null
    }
    if (programmaticScrolling === active) return
    programmaticScrolling = active
    listeners.forEach((listener) => {
        try {
            listener(active, resolvedTarget)
        } catch {
            // Isolate listener errors
        }
    })
}

export function nextScrollToken() {
    activeScrollToken += 1
    return activeScrollToken
}

export function isCurrentScrollToken(token) {
    return token === activeScrollToken
}
