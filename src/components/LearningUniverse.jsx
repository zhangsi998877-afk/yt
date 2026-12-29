import { useState } from "react";

import CircularGallery from "./CircularGallery.jsx";

import { LEARNING_NODES } from "../data.js";

const proofByFocus = {
  "python-adventure": ["/media/yt-showcase-01.jpg", "/media/yt-showcase-02.jpg", "/media/yt-showcase-03.jpg"],
  "competition-floor": ["/media/yt-showcase-04.jpg", "/media/yt-showcase-05.jpg", "/media/yt-showcase-06.jpg"],
  "ai-classroom": ["/media/yt-showcase-07.jpg", "/media/yt-showcase-08.jpg", "/media/yt-showcase-09.jpg"],
  "robot-competition-team": ["/media/yt-showcase-10.jpg", "/media/yt-showcase-11.jpg", "/media/yt-showcase-12.jpg"],
  "code-research": ["/media/yt-showcase-13.jpg", "/media/yt-showcase-14.jpg", "/media/yt-showcase-15.jpg"],
  "class-system": ["/media/yt-showcase-16.jpg", "/media/yt-showcase-17.jpg", "/media/yt-showcase-01.jpg"],
};

const galleryItems = Array.from({ length: 17 }, (_, index) => ({
  image: `/media/yt-showcase-${String(index + 1).padStart(2, "0")}.jpg`,
  text: `COURSE MOMENT 路 ${String(index + 1).padStart(2, "0")}`,
}));

const GALLERY_FONT = "bold 22px \"Share Tech Mono\", \"Microsoft YaHei\", monospace";

export default function LearningUniverse() {
  const [activeId, setActiveId] = useState(LEARNING_NODES[0].id);
  const activeNode = LEARNING_NODES.find((node) => node.id === activeId) ?? LEARNING_NODES[0];
  const activeProofImages = proofByFocus[activeNode.focus] ?? proofByFocus[LEARNING_NODES[0].focus];

  return (
    <section id="learning-universe" data-testid="learning-universe" className="learning-universe-section">
      <div className="section-shell learning-universe-shell">
        <div className="section-kicker">Interactive Map</div>
        <div className="learning-universe-head">
          <h2>Learning Console</h2>
          <p>Map six learning paths. Tap a node to preview the matching studio scenes.</p>
        </div>

        <div className="learning-universe-grid">
          <div className="learning-orbit" aria-label="Learning nodes">
            <div className="learning-starfield" aria-hidden="true">
              {Array.from({ length: 16 }, (_, index) => (
                <span
                  key={index}
                  style={{
                    "--star-index": index,
                    "--star-x": `${10 + ((index * 37) % 80)}%`,
                    "--star-y": `${9 + ((index * 53) % 78)}%`,
                  }}
                />
              ))}
            </div>
            <div className="learning-orbit-ring learning-orbit-ring-1" aria-hidden="true" />
            <div className="learning-orbit-ring learning-orbit-ring-2" aria-hidden="true" />
            <div className="learning-orbit-ring learning-orbit-ring-3" aria-hidden="true" />
            <div className="learning-comet" aria-hidden="true" />
            <div className="learning-orbit-core" aria-hidden="true">
              <strong>Learning Path</strong>
              <span>PATH MAP</span>
            </div>
            {LEARNING_NODES.map((node, index) => (
              <button
                key={node.id}
                type="button"
                data-testid={`learning-node-${node.id}`}
                className={`learning-node ${node.id === activeId ? "is-active" : ""}`}
                style={{
                  "--node-index": index,
                  "--node-total": LEARNING_NODES.length,
                }}
                onClick={() => setActiveId(node.id)}
              >
                <i aria-hidden="true" />
                <span>{node.title}</span>
              </button>
            ))}
          </div>

          <article className="learning-node-panel interactive-surface">
            <div className="learning-proof-visual" data-testid="learning-proof-visual">
              <div className="learning-proof-gallery" key={activeNode.id}>
                {activeProofImages.map((src, index) => (
                  <figure key={src} className={`learning-proof-frame learning-proof-frame-${index + 1}`}>
                    <img
                      src={src}
                      alt={`${activeNode.title} 鐎涳缚绡勯悳鏉挎簚 ${index + 1}`}
                      data-testid={index === 0 ? "learning-proof-image" : undefined}
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                ))}
              </div>
              <div className="learning-proof-scan" aria-hidden="true" />
              <div className="learning-proof-caption">
                <p className="panel-index">Selected Path</p>
                <h3>{activeNode.title}</h3>
                <strong>{activeNode.subtitle}</strong>
              </div>
            </div>
            <div className="learning-node-copy">
              <p>{activeNode.description}</p>
              <div className="chip-row">
                {activeNode.chips.map((chip) => (
                  <span key={chip}>{chip}</span>
                ))}
              </div>
            </div>
          </article>
        </div>

        <div className="learning-photo-wall-heading">
          <p className="section-kicker">Course Showcase</p>
          <h3>缁涙牕鍨濋幍褑顢戝ú璇插З</h3>
        </div>

        <div className="learning-circular-gallery" data-testid="yt-photo-wall">
          <CircularGallery
            items={galleryItems}
            bend={2.4}
            textColor="#f3f1ec"
            borderRadius={0.06}
            scrollEase={0.04}
            scrollSpeed={1.4}
            font={GALLERY_FONT}
          />
        </div>
      </div>
    </section>
  );
}