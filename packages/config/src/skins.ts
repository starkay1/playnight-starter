export type Skin = 'nightclub'|'festival'|'hiphop'|'cocktail'
export const skins: Record<Skin, Record<string,string>> = {
  nightclub:{ '--pn-primary':'#6C5CE7' },
  festival:{ '--pn-primary':'#FF6AD5' },
  hiphop:{ '--pn-primary':'#FFD166' },
  cocktail:{ '--pn-primary':'#22D3EE' }
}
