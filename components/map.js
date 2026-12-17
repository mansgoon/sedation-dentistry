// Keyless Google Maps embed. Replaces the Maps JavaScript API version, which
// stopped rendering when billing was disabled on its Cloud project.
const EMBED_SRC =
  'https://maps.google.com/maps?q=Awake+Or+Asleep,+325+Central+Parkway+West,+Mississauga,+ON+L5B+3X9&z=17&output=embed';

export function Map() {
  return (
    <div className="box-border aspect-[1.42] min-h-[20px] min-w-[20px] overflow-hidden rounded-lg border-2 border-[#5BA3BB] animate-fade-in animation-delay-1">
      <iframe
        title="Map to Awake or Asleep, 325 Central Parkway West, Mississauga"
        src={EMBED_SRC}
        className="w-full h-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
