export function DeskLamp() {
  return (
    <div className="bs-lamp" aria-hidden="true">
      <img
        src="/stickers/basement-lamp-aura.webp"
        alt=""
        className="bs-lamp__aura"
        loading="lazy"
      />
      <img
        src="/stickers/basement-lamp.webp"
        alt=""
        className="bs-lamp__img"
        loading="lazy"
      />
    </div>
  )
}

export function BasementShelf() {
  return (
    <div className="bs-shelf-wrap" aria-hidden="true">
      <img
        src="/stickers/basement-shelf.webp"
        alt=""
        className="bs-shelf-img"
        loading="lazy"
      />
    </div>
  )
}
