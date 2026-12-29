export function someValue(arr: boolean[]): boolean {
  return arr.some(item => !!item);
}

export function everyValue(arr: boolean[]): boolean {
  return arr.every(item => !!item);
}
