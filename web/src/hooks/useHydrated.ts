import { useSyncExternalStore } from 'react'

const never = () => () => {}

// False in the server HTML, true once React is running. Lets content stay open without JavaScript.
export function useHydrated() {
  return useSyncExternalStore(
    never,
    () => true,
    () => false,
  )
}
