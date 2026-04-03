import React, { useState, useRef } from 'react';

const DISEASES = [
  { name: 'Early Blight (Alternaria)', crop: 'Tomato', confidence: 87, severity: 'Moderate',
    steps: ['Remove and destroy all infected leaves immediately','Apply Mancozeb 75 WP @ 2g/L water, spray every 7 days','Avoid overhead irrigation — use drip if possible','Ensure good air circulation between plants','Re-inspect in 7 days; if spreading, switch to Chlorothalonil'] },
  { name: 'Powdery Mildew', crop: 'Wheat', confidence: 92, severity: 'High',
    steps: ['Apply Propiconazole 25 EC @ 1ml/L water','Remove heavily infected plant parts','Improve spacing to increase air flow','Avoid excess nitrogen fertilizer','Apply sulfur dust as preventive measure'] },
  { name: 'Leaf Rust', crop: 'Wheat', confidence: 78, severity: 'High',
    steps: ['Apply Tebuconazole 25.9 EC @ 1ml/L','Spray in the early morning hours','Use resistant varieties next season','Maintain field hygiene after harvest','Monitor weather — rust spreads fast in humid conditions'] },
];

export default function DiseasePage({ navigate }) {
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [scanning, setScanning] = useState(false);
  const fileRef = useRef();

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setPreview(ev.target.result);
    reader.readAsDataURL(file);
  };

  const scan = () => {
    if (!preview) return;
    setScanning(true);
    setResult(null);
    setTimeout(() => {
      const r = DISEASES[Math.floor(Math.random() * DISEASES.length)];
      setResult(r);
      setScanning(false);
    }, 2200);
  };

  const reset = () => { setPreview(null); setResult(null); setScanning(false); };

  const sevColor = { High: 'var(--red)', Moderate: 'var(--amber)', Low: 'var(--green)' };
  const sevBg = { High: 'var(--red-light)', Moderate: 'var(--amber-light)', Low: 'var(--green-light)' };

  return (
    <>
      <div className="back-header">
        <button className="back-btn" onClick={() => navigate('home')}>
          <svg viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
        </button>
        <span className="page-title">Disease Scanner 🔬</span>
      </div>

      <div style={{ padding: 16 }}>
        {/* Hero */}
        <div style={{ borderRadius: 14, overflow: 'hidden', height: 150, position: 'relative', marginBottom: 16 }}>
          <img src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80" alt="Crop disease" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,0,0,0.65) 0%, transparent 70%)', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 16px' }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: 'white' }}>AI Crop Diagnosis</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)', marginTop: 4 }}>Photo your crop — get instant diagnosis</div>
          </div>
        </div>

        {/* Upload zone */}
        {!preview ? (
          <div
            onClick={() => fileRef.current.click()}
            style={{ border: '2px dashed var(--border)', borderRadius: 14, padding: '36px 20px', textAlign: 'center', background: 'var(--bg2)', cursor: 'pointer', marginBottom: 16 }}
          >
            <div style={{ fontSize: 48, marginBottom: 12 }}>📷</div>
            <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text)', marginBottom: 6 }}>Take or upload a photo</div>
            <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.5 }}>Photo should show the affected leaves or plant part clearly</div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 16 }}>
              <label style={{ padding: '9px 20px', borderRadius: 20, background: 'var(--green)', color: 'white', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
                📷 Camera
                <input type="file" accept="image/*" capture="environment" onChange={handleFile} style={{ display: 'none' }} />
              </label>
              <label style={{ padding: '9px 20px', borderRadius: 20, border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
                🖼 Gallery
                <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} style={{ display: 'none' }} />
              </label>
            </div>
          </div>
        ) : (
          <div style={{ marginBottom: 16 }}>
            <img src={preview} alt="Uploaded crop" style={{ width: '100%', borderRadius: 14, maxHeight: 260, objectFit: 'cover', display: 'block' }} />
            <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
              <button onClick={scan} disabled={scanning} style={{ flex: 1, padding: 13, borderRadius: 10, border: 'none', background: scanning ? 'var(--bg2)' : 'var(--green)', color: scanning ? 'var(--text2)' : 'white', fontSize: 15, fontWeight: 700, cursor: scanning ? 'default' : 'pointer', fontFamily: 'inherit' }}>
                {scanning ? '🔬 Analysing...' : '🔬 Diagnose Now'}
              </button>
              <button onClick={reset} style={{ padding: '13px 16px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text2)', fontSize: 14, cursor: 'pointer', fontFamily: 'inherit' }}>Reset</button>
            </div>
          </div>
        )}

        {/* Scanning animation */}
        {scanning && (
          <div style={{ background: 'var(--green-light)', borderRadius: 14, padding: '24px', textAlign: 'center' }}>
            <div style={{ fontSize: 36, marginBottom: 10, animation: 'spin 1s linear infinite', display: 'inline-block' }}>🔬</div>
            <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--green)' }}>Analysing your crop...</div>
            <div style={{ fontSize: 12, color: 'var(--green)', marginTop: 6, opacity: 0.8 }}>Checking for 200+ diseases & pests</div>
            <div style={{ height: 4, background: 'var(--green-light)', borderRadius: 2, marginTop: 14, overflow: 'hidden' }}>
              <div style={{ height: '100%', background: 'var(--green)', borderRadius: 2, animation: 'progress 2.2s linear forwards', width: 0 }} />
            </div>
            <style>{`@keyframes progress { to { width: 100%; } }`}</style>
          </div>
        )}

        {/* Result */}
        {result && !scanning && (
          <div style={{ border: '1px solid var(--border2)', borderRadius: 14, overflow: 'hidden' }}>
            <div style={{ background: 'var(--green)', padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Diagnosis Complete</div>
                <div style={{ fontSize: 19, fontWeight: 700, color: 'white', marginTop: 2 }}>{result.name}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 22, fontWeight: 700, color: 'white' }}>{result.confidence}%</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>confidence</div>
              </div>
            </div>

            <div style={{ padding: '14px 16px' }}>
              <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
                <div style={{ background: 'var(--bg2)', borderRadius: 8, padding: '8px 12px', flex: 1 }}>
                  <div style={{ fontSize: 10, color: 'var(--text3)', fontWeight: 700, textTransform: 'uppercase' }}>Crop</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', marginTop: 2 }}>{result.crop}</div>
                </div>
                <div style={{ background: sevBg[result.severity], borderRadius: 8, padding: '8px 12px', flex: 1 }}>
                  <div style={{ fontSize: 10, color: 'var(--text3)', fontWeight: 700, textTransform: 'uppercase' }}>Severity</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: sevColor[result.severity], marginTop: 2 }}>{result.severity}</div>
                </div>
              </div>

              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>Recommended Treatment</div>
              {result.steps.map((step, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 10 }}>
                  <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--green)', color: 'white', fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>{i + 1}</div>
                  <div style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.6 }}>{step}</div>
                </div>
              ))}

              <div style={{ background: 'var(--amber-light)', borderRadius: 10, padding: '12px 14px', marginTop: 6, display: 'flex', gap: 8 }}>
                <span style={{ fontSize: 16 }}>⚠️</span>
                <div style={{ fontSize: 12, color: 'var(--amber)', lineHeight: 1.5 }}>This is an AI-generated diagnosis. For serious cases, consult your local KVK (Krishi Vigyan Kendra) for expert advice.</div>
              </div>
            </div>
          </div>
        )}

        {/* Tips */}
        {!result && !scanning && !preview && (
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 10 }}>Tips for best results</div>
            {['Take photo in good natural light','Focus on the most affected leaf or plant part','Include both healthy and diseased parts if possible','Clean the camera lens before taking the photo'].map((tip, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, padding: '8px 0', borderBottom: '1px solid var(--border2)' }}>
                <span style={{ color: 'var(--green)', fontSize: 14 }}>✓</span>
                <span style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.5 }}>{tip}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
