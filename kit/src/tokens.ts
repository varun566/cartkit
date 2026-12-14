export const tokens = {
  paper: '#f8f6ef',
  ink: '#202d33',
  rust: '#a33c29',
  muted: '#596367',
  line: '#d9d6cb',
  wash: '#edeae1',
  gutter: '16px',
}

export const themeStyle = Object.entries(tokens)
  .map(([name, value]) => `--${name}: ${value}`)
  .join(';')
