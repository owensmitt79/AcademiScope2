/**
 * BackgroundMotion — Formal animated background layer.
 * Renders floating geometric rings and soft radial blobs behind page content.
 * Uses CSS classes defined in style.css.
 */
export default function BackgroundMotion() {
  return (
    <div className="bg-motion-layer" aria-hidden="true">
      {/* Large outer ring — drifts slowly top-right */}
      <div
        className="bg-ring"
        style={{
          width: '700px', height: '700px',
          top: '-300px', right: '-200px',
          '--dur': '50s', '--delay': '0s',
        }}
      />
      {/* Medium ring — bottom-left, counter-drift */}
      <div
        className="bg-ring bg-ring-2"
        style={{
          width: '500px', height: '500px',
          bottom: '-200px', left: '-150px',
          '--dur': '38s', '--delay': '-10s',
        }}
      />
      {/* Small accent ring — center-right */}
      <div
        className="bg-ring"
        style={{
          width: '300px', height: '300px',
          top: '40%', right: '10%',
          '--dur': '28s', '--delay': '-5s',
        }}
      />
      {/* Soft radial blob — upper-center */}
      <div
        className="bg-blob"
        style={{
          width: '600px', height: '600px',
          top: '-100px', left: '30%',
          '--dur': '12s', '--delay': '0s',
        }}
      />
      {/* Soft radial blob — lower-right */}
      <div
        className="bg-blob"
        style={{
          width: '500px', height: '500px',
          bottom: '5%', right: '5%',
          '--dur': '9s', '--delay': '-4s',
        }}
      />
    </div>
  );
}
