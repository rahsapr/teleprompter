import './HelpModal.css';

const HelpModal = ({ onClose }) => {
    return (
        <div className="help-overlay" onClick={onClose}>
            <div className="help-modal" onClick={e => e.stopPropagation()}>
                <button className="close-help-btn" onClick={onClose}>&times;</button>

                <h2>How to Use</h2>

                <div className="help-section">
                    <h3>Controls</h3>
                    <ul className="shortcut-list">
                        <li className="shortcut-item">
                            <span>Play / Pause</span>
                            <span className="key">Space</span>
                        </li>
                        <li className="shortcut-item">
                            <span>Adjust Speed</span>
                            <span className="key">↑</span> / <span className="key">↓</span>
                        </li>
                        <li className="shortcut-item">
                            <span>Stop & Exit</span>
                            <span className="key">ESC</span>
                        </li>
                    </ul>
                </div>

                <div className="help-section">
                    <h3>Pro Tips</h3>
                    <ul className="shortcut-list" style={{ display: 'block' }}>
                        <li style={{ marginBottom: '8px' }}>
                            • <strong>Drag & Drop:</strong> Drag any <code>.txt</code> file directly into the editor.
                        </li>
                        <li style={{ marginBottom: '8px' }}>
                            • <strong>Focus Mask:</strong> The gradient overlay keeps your eyes on the center line.
                        </li>
                        <li style={{ marginBottom: '8px' }}>
                            • <strong>Auto-Save:</strong> All your scripts are saved instantly to your browser.
                        </li>
                        <li>
                            • <strong>Dyslexic Mode:</strong> Use the "Aa" button for easier reading.
                        </li>
                    </ul>
                </div>

                <div style={{
                    marginTop: '2rem',
                    textAlign: 'center',
                    fontSize: '0.8rem',
                    color: '#666',
                    borderTop: '1px solid rgba(255,255,255,0.05)',
                    paddingTop: '1rem'
                }}>
                    Teleprompter.Online v1.0
                </div>
            </div>
        </div>
    );
};

export default HelpModal;
