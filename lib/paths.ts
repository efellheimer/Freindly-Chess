export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

export function pieceSrc(color: 'w' | 'b', type: string): string {
  return `${basePath}/pieces/${color}${type.toUpperCase()}.svg`
}
