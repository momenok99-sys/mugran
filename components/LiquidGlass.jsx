const glassAssets = {
  asterisk: ['01-asterisk.png', 528, 573],
  lightning: ['02-lightning.png', 393, 650],
  megaphone: ['04-megaphone.png', 984, 984],
  envelope: ['05-envelope.png', 583, 465],
  panels: ['08-glass-panels.png', 598, 343],
  plane: ['09-paper-plane.png', 518, 501],
};

export function GlassImage({ object, className }) {
  const [file, width, height] = glassAssets[object];
  return (
    <img
      className={className}
      src={'/images/glass/' + file}
      width={width}
      height={height}
      alt=""
      loading="lazy"
      decoding="async"
    />
  );
}

export function GlassObject({ object }) {
  return (
    <div className="liquid-glass-object" data-liquid-glass={object} aria-hidden="true">
      <div data-glass-scroll>
        <div data-glass-enter>
          <div data-glass-pointer>
            <div data-glass-detail>
              <GlassImage object={object} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
