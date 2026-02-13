let canceled = false

self.onmessage = (e) => {
  const m = e.data || {}
  if (m.type === "cancel") {
    canceled = true
    return
  }
  if (m.type === "start") run(m.n)
}

function run(n){
  canceled = false

  try {
    let found = 0
    let x = 2
    const step = Math.max(2000, Math.floor(n / 100))

    while (found < n) {
      if (canceled) {
        self.postMessage({ type: "canceled" })
        return
      }

      if (isPrime(x)) found++

      if (found % step === 0) {
        const p = Math.min(100, Math.floor(found * 100 / n))
        self.postMessage({ type: "progress", p })
      }

      x++
    }

    self.postMessage({ type: "done", result: x - 1 })
  } catch {
    self.postMessage({ type: "error" })
  }
}

function isPrime(x){
  if (x < 2) return false
  if (x % 2 === 0) return x === 2
  const r = Math.floor(Math.sqrt(x))
  for (let i = 3; i <= r; i += 2) {
    if (x % i === 0) return false
  }
  return true
}