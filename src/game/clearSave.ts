export function clearSave(store: Pick<Storage, 'removeItem'>) {
  for (const name of ['avatar', 'dailychallenge', 'wallet', 'festival', 'boosters', 'gifts', 'progress',
    'regulars', 'restaurant', 'tutorial', 'stars', 'music', 'sound', 'haptics']) {
    store.removeItem('bentopia.' + name)
  }
}
