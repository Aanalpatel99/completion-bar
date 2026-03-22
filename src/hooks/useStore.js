import { useState, useEffect, useCallback } from 'react'

const INITIAL = {
  todos: { today: [], week: [], month: [], year: [] },
  water: 0,
  food: [],
  sse: [],
  analysis: { up: [], dr: [], ex: [] },
  quoteIdx: 0,
  mood: null,
}

function load() {
  try {
    const s = localStorage.getItem('completion-bar-v1')
    return s ? { ...INITIAL, ...JSON.parse(s) } : INITIAL
  } catch { return INITIAL }
}

export function useStore() {
  const [state, setState] = useState(load)

  useEffect(() => {
    localStorage.setItem('completion-bar-v1', JSON.stringify(state))
  }, [state])

  const update = useCallback((fn) => setState(s => ({ ...s, ...fn(s) })), [])

  // Todos
  const addTodo = useCallback((period, text) => {
    if (!text.trim()) return
    update(s => ({
      todos: {
        ...s.todos,
        [period]: [...s.todos[period], { id: Date.now(), text: text.trim(), done: false }]
      }
    }))
  }, [update])

  const toggleTodo = useCallback((period, id) => {
    update(s => ({
      todos: {
        ...s.todos,
        [period]: s.todos[period].map(t => t.id === id ? { ...t, done: !t.done } : t)
      }
    }))
  }, [update])

  const deleteTodo = useCallback((period, id) => {
    update(s => ({
      todos: {
        ...s.todos,
        [period]: s.todos[period].filter(t => t.id !== id)
      }
    }))
  }, [update])

  // Water
  const setWater = useCallback((val) => {
    update(s => ({ water: Math.max(0, Math.min(8, val)) }))
  }, [update])

  // Food
  const addFood = useCallback((item) => {
    update(s => ({ food: [...s.food, { ...item, id: Date.now() }] }))
  }, [update])

  const deleteFood = useCallback((id) => {
    update(s => ({ food: s.food.filter(f => f.id !== id) }))
  }, [update])

  // SSE (sleep/stress/energy)
  const logSSE = useCallback((entry) => {
    update(s => ({
      sse: [{ ...entry, id: Date.now(), date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) }, ...s.sse].slice(0, 30)
    }))
  }, [update])

  // Analysis
  const addAnalysis = useCallback((tab, item) => {
    update(s => ({
      analysis: { ...s.analysis, [tab]: [...s.analysis[tab], { ...item, id: Date.now() }] }
    }))
  }, [update])

  const deleteAnalysis = useCallback((tab, id) => {
    update(s => ({
      analysis: { ...s.analysis, [tab]: s.analysis[tab].filter(i => i.id !== id) }
    }))
  }, [update])

  const setMood = useCallback((mood) => update(() => ({ mood })), [update])
  const setQuoteIdx = useCallback((i) => update(() => ({ quoteIdx: i })), [update])

  // Completion %
  const todayKey = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  let done = 0, total = 0
  const todayTodos = state.todos.today
  total += todayTodos.length
  done += todayTodos.filter(t => t.done).length
  total++; if (state.water >= 8) done++
  total++; if (state.food.length > 0) done++
  total++; if (state.sse.length && state.sse[0].date === todayKey) done++
  total++; if (state.mood) done++
  const completion = total === 0 ? 0 : Math.round((done / total) * 100)

  return {
    state, completion,
    addTodo, toggleTodo, deleteTodo,
    setWater,
    addFood, deleteFood,
    logSSE,
    addAnalysis, deleteAnalysis,
    setMood, setQuoteIdx,
  }
}
