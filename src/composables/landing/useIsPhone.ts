import { useMediaQuery } from '@vueuse/core'

/** Phones show one step, card or question at a time. Matches the 699px breakpoint in the styles. */
export const useIsPhone = () => useMediaQuery('(max-width: 699px)')
