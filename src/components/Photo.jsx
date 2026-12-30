// An image that leaves a plain green box if it cannot load
export default function Photo({ src, alt, className = '' }) {
  return (
    <div className={`overflow-hidden bg-tea-500 ${className}`}>
      <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" onError={(e) => { e.target.style.display = 'none' }} />
    </div>
  )
}
