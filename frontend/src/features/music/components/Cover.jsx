// Images database mein nahi hain, is liye naam se rang wala cover banta hai
export default function Cover({ name = '', round = false }) {
  const hue = [...name].reduce((sum, c) => sum + c.charCodeAt(0) * 7, 0) % 360
  const background = `linear-gradient(135deg, hsl(${hue} 65% 45%), hsl(${(hue + 60) % 360} 60% 18%))`

  return (
    <div className={round ? 'cover round' : 'cover'} style={{ background }}>
      {name.charAt(0).toUpperCase()}
    </div>
  )
}
