import '@testing-library/jest-dom/vitest'
import { MotionGlobalConfig } from 'motion/react'
MotionGlobalConfig.skipAnimations = true
// jsdom não tem IntersectionObserver (usado por whileInView)
class IO { observe() {} unobserve() {} disconnect() {} takeRecords() { return [] } }
;(globalThis as unknown as { IntersectionObserver: unknown }).IntersectionObserver ??= IO
