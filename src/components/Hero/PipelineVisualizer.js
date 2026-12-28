import React, { memo, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCopy,
  faCheck,
  faDatabase,
  faBrain,
  faMagnifyingGlass,
  faCloud,
  faTerminal,
} from '@fortawesome/free-solid-svg-icons';
import './PipelineVisualizer.css';

const PIPELINE_NODES = [
  {
    id: 'ingest',
    label: 'Data Ingestion',
    sub: 'Scraping · Collectors',
    icon: faDatabase,
    tone: 'cyan',
    detail: 'Custom scraping pipelines and automated collectors feeding clean structured records into production stores (Trackzio, Intel).',
    tags: ['Python', 'Django', 'MongoDB'],
  },
  {
    id: 'encode',
    label: 'AI Inference',
    sub: 'DINOv2 · CNNs · LLMs',
    icon: faBrain,
    tone: 'indigo',
    detail: 'Vision and language model integration turning raw user photos and queries into rich semantic embeddings and chatbot answers.',
    tags: ['DINOv2', 'CNNs', 'Vertex AI'],
  },
  {
    id: 'retrieve',
    label: 'Vector Search',
    sub: 'Qdrant · ChromaDB',
    icon: faMagnifyingGlass,
    tone: 'violet',
    detail: 'High-recall approximate nearest-neighbor retrieval — raising Insecto AI pipeline efficiency from 55% to 90% on unknown datasets.',
    tags: ['Qdrant', 'ChromaDB'],
  },
  {
    id: 'serve',
    label: 'Production API',
    sub: 'Node.js · Docker · GCP',
    icon: faCloud,
    tone: 'emerald',
    detail: 'Concurrent RESTful APIs orchestrating 5+ live AI mobile app backends across AWS and GCP with high availability.',
    tags: ['Node.js', 'Express', 'AWS', 'GCP'],
  },
];

function PipelineVisualizer({ profile, onCopy }) {
  const [activeTab, setActiveTab] = useState('pipeline');
  const [activeNodeId, setActiveNodeId] = useState('retrieve');
  const [copiedManifest, setCopiedManifest] = useState(false);

  const activeNode = PIPELINE_NODES.find((node) => node.id === activeNodeId) || PIPELINE_NODES[0];
  const manifestJson = JSON.stringify(profile.manifest, null, 2);

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(manifestJson);
      setCopiedManifest(true);
      onCopy('Copied profile.json to clipboard');
      setTimeout(() => setCopiedManifest(false), 1800);
    } catch {
      onCopy('Clipboard unavailable — please select text manually');
    }
  };

  return (
    <div className="console-frame surface-card">
      <div className="console-header">
        <div className="console-dots" aria-hidden="true">
          <span className="console-dot console-dot--red" />
          <span className="console-dot console-dot--amber" />
          <span className="console-dot console-dot--green" />
        </div>

        <div className="console-tabs" role="tablist" aria-label="Engineering console views">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'pipeline'}
            className={`console-tab ${activeTab === 'pipeline' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('pipeline')}
          >
            inference.graph
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'benchmarks'}
            className={`console-tab ${activeTab === 'benchmarks' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('benchmarks')}
          >
            metrics.log
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'json'}
            className={`console-tab ${activeTab === 'json' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('json')}
          >
            profile.json
          </button>
        </div>
      </div>

      <div className="console-body">
        {activeTab === 'pipeline' && (
          <div className="pipeline-view" role="tabpanel" aria-label="AI Inference Pipeline">
            <div className="pipeline-status-bar">
              <span className="pipeline-live">
                <span className="pulse-dot" aria-hidden="true" />
                Live production blueprint
              </span>
              <span className="pipeline-hint">Select a node</span>
            </div>

            <div className="pipeline-nodes">
              {PIPELINE_NODES.map((node, index) => {
                const isSelected = node.id === activeNodeId;
                return (
                  <React.Fragment key={node.id}>
                    <button
                      type="button"
                      className={`pipeline-node pipeline-node--${node.tone} ${isSelected ? 'is-selected' : ''}`}
                      onClick={() => setActiveNodeId(node.id)}
                      aria-pressed={isSelected}
                    >
                      <span className="pipeline-node__icon" aria-hidden="true">
                        <FontAwesomeIcon icon={node.icon} />
                      </span>
                      <span className="pipeline-node__meta">
                        <span className="pipeline-node__label">{node.label}</span>
                        <span className="pipeline-node__sub">{node.sub}</span>
                      </span>
                      <span className="pipeline-node__step">0{index + 1}</span>
                    </button>

                    {index < PIPELINE_NODES.length - 1 && (
                      <div className="pipeline-connector" aria-hidden="true">
                        <span className="pipeline-packet" style={{ animationDelay: `${index * 0.45}s` }} />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            <div className="pipeline-inspector">
              <div className="pipeline-inspector__head">
                <FontAwesomeIcon icon={faTerminal} className="pipeline-inspector__icon" />
                <span>{activeNode.label}</span>
              </div>
              <p className="pipeline-inspector__text">{activeNode.detail}</p>
              <div className="pipeline-inspector__tags">
                {activeNode.tags.map((tag) => (
                  <span key={tag} className="chip chip--cyan">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'benchmarks' && (
          <div className="benchmarks-view" role="tabpanel" aria-label="Verified engineering metrics">
            <div className="pipeline-status-bar">
              <span className="pipeline-live">
                <span className="pulse-dot" aria-hidden="true" />
                Reported project outcomes
              </span>
              <span className="pipeline-hint">Verified</span>
            </div>

            <div className="benchmark-legend" aria-hidden="true">
              <span className="benchmark-legend__item">
                <span className="benchmark-legend__swatch benchmark-legend__swatch--base" />
                Baseline
              </span>
              <span className="benchmark-legend__item">
                <span className="benchmark-legend__swatch benchmark-legend__swatch--delta" />
                Gain / Saved
              </span>
            </div>

            <div className="benchmark-list">
              {profile.benchmarks.map((item) => (
                <div key={item.label} className="benchmark-item">
                  <div className="benchmark-item__top">
                    <div>
                      <div className="benchmark-item__label">{item.label}</div>
                      <div className="benchmark-item__context">{item.context}</div>
                    </div>
                    <span className={`benchmark-item__metric benchmark-item__metric--${item.tone}`}>
                      {item.metric}
                    </span>
                  </div>

                  {item.type === 'milestone' ? (
                    <>
                      <div className="benchmark-track" aria-hidden="true">
                        <span
                          className={`benchmark-seg benchmark-seg--${item.tone}`}
                          style={{ left: 0, width: `${item.fillWidth}%` }}
                        />
                        <span className="benchmark-tick" style={{ left: '50%' }} />
                      </div>
                      <div className="benchmark-diff-row">
                        <span className="benchmark-scale-group">
                          {item.scaleTicks.map((tick) => (
                            <span key={tick}>{tick}</span>
                          ))}
                        </span>
                        <span className={`benchmark-delta benchmark-delta--${item.tone}`}>
                          {item.deltaLabel}
                        </span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="benchmark-track" aria-hidden="true">
                        <span
                          className="benchmark-seg benchmark-seg--base"
                          style={{ left: 0, width: `${item.baseWidth}%` }}
                        />
                        <span
                          className={`benchmark-seg benchmark-seg--${item.tone} ${
                            item.type === 'reduction' ? 'benchmark-seg--saved' : ''
                          }`}
                          style={{ left: `${item.deltaStart}%`, width: `${item.deltaWidth}%` }}
                        />
                        <span
                          className="benchmark-marker"
                          style={{ left: `${item.markerPos}%` }}
                        />
                      </div>
                      <div className="benchmark-diff-row">
                        <span className="benchmark-endpoints">
                          <span>{item.beforeLabel}</span>
                          <span className="benchmark-sep">·</span>
                          <span>{item.afterLabel}</span>
                        </span>
                        <span className={`benchmark-delta benchmark-delta--${item.tone}`}>
                          {item.deltaLabel}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'json' && (
          <div className="json-view" role="tabpanel" aria-label="Developer JSON manifest">
            <div className="pipeline-status-bar">
              <span className="pipeline-hint">~/chitvan/profile.json</span>
              <button
                type="button"
                className="json-copy-btn"
                onClick={handleCopyJson}
              >
                <FontAwesomeIcon icon={copiedManifest ? faCheck : faCopy} />
                {copiedManifest ? 'Copied' : 'Copy'}
              </button>
            </div>
            <pre className="json-code">
              <code>{manifestJson}</code>
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default memo(PipelineVisualizer);
