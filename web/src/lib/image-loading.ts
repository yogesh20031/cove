// Photos further down the page start downloading with the page, not when the visitor scrolls near
// them. On a slow line that means they are already there by the time anyone reaches them. Low
// priority keeps them from competing with the hero photo, which is preloaded.
export const loadEarly = { loading: 'eager', fetchPriority: 'low' } as const
