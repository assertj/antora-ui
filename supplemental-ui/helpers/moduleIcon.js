'use strict'

// Icon of a module card on the home page, from img/modules/<component name>.svg.
// Monochrome icons are drawn with a CSS mask so that they follow the theme text color.
const ICONS = {
  'assertj-core': {},
  'assertj-db': { mono: true },
  'assertj-guava': {},
  'assertj-joda-time': {},
  'assertj-neo4j': {},
  'assertj-swing': {},
}

module.exports = (name) => {
  const icon = ICONS[name]
  return icon && { file: `img/modules/${name}.svg`, mono: !!icon.mono }
}
