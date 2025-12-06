import React from 'react';
import { PlayIcon, PauseIcon, MicIcon, TextIcon, MirrorIcon, FocusIcon, SunIcon, MoonIcon, HelpIcon } from './Icons';


const ControlPanel = ({
    isPlaying,
    setIsPlaying,
    speed,
    setSpeed,
    fontSize,
    setFontSize,
    isMirrored,
    setIsMirrored,
    isDyslexic,
    setIsDyslexic,
    isLightMode,
    setIsLightMode,
    showFocusMask,
    setShowFocusMask,
    isListening,
    onToggleVoice,
    onHelp
}) => {
    return (
        <div className="control-bar glass">
            <div className="control-group main-action">
                <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className={`play-toggle ${isPlaying ? 'active' : ''}`}
                    data-tooltip={isPlaying ? 'Pause auto-scroll (Space)' : 'Start auto-scroll (Space)'}
                >
                    {isPlaying ? <PauseIcon size={24} /> : <PlayIcon size={24} className="play-icon-offset" />}
                </button>
            </div>

            <div className="divider" />

            {/* Speed Control */}
            <div className="control-group">
                <label className="control-label">Speed</label>
                <div className="slider-wrapper">
                    <span className="value-badge">{speed}</span>
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={speed}
                        onChange={(e) => setSpeed(Number(e.target.value))}
                        style={{ '--progress': `${speed}%` }}
                    />
                </div>
            </div>

            {/* Font Control */}
            <div className="control-group">
                <label className="control-label">Size</label>
                <div className="slider-wrapper">
                    <span className="value-badge">{fontSize}px</span>
                    <input
                        type="range"
                        min="20"
                        max="150"
                        value={fontSize}
                        onChange={(e) => setFontSize(Number(e.target.value))}
                        style={{ '--progress': `${(fontSize - 20) / (150 - 20) * 100}%` }}
                    />
                </div>
            </div>

            <div className="divider" />

            {/* Toggles */}
            <div className="control-group toggles">
                <button
                    onClick={() => setIsMirrored(!isMirrored)}
                    className={`icon-btn ${isMirrored ? 'active' : ''}`}
                    data-tooltip="Mirror Text"
                >
                    <MirrorIcon size={20} />
                </button>

                <button
                    onClick={() => setIsDyslexic(!isDyslexic)}
                    className={`icon-btn ${isDyslexic ? 'active' : ''}`}
                    data-tooltip="Easy Reading Mode"
                >
                    <TextIcon size={20} />
                </button>

                <button
                    onClick={() => setShowFocusMask(!showFocusMask)}
                    className={`icon-btn ${showFocusMask ? 'active' : ''}`}
                    data-tooltip="Focus Mask"
                >
                    <FocusIcon size={20} />
                </button>

                <button
                    onClick={() => setIsLightMode(!isLightMode)}
                    className={`icon-btn ${isLightMode ? 'active' : ''}`}
                    data-tooltip={isLightMode ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
                >
                    {isLightMode ? <SunIcon size={20} /> : <MoonIcon size={20} />}
                </button>
            </div>

            <div className="divider" />

            <div className="control-group extra">
                <button
                    onClick={onToggleVoice}
                    className={`icon-btn voice-btn ${isListening ? 'active recording' : ''}`}
                    data-tooltip={isListening ? 'Stop Voice Control' : 'Start Voice Control'}
                >
                    <MicIcon size={24} />
                </button>

                <button
                    onClick={onHelp}
                    className="icon-btn"
                    data-tooltip="Shortcuts & Help"
                >
                    <HelpIcon size={20} />
                </button>
            </div>

            <style jsx>{`
        .control-bar {
          position: fixed;
          bottom: 40px;
          left: 50%;
          transform: translateX(-50%);
          height: 72px;
          padding: 0 24px;
          display: flex;
          align-items: center;
          gap: 24px;
          border-radius: var(--radius-xl);
          z-index: 9999;
          transition: transform 0.4s var(--ease-spring), opacity 0.3s ease, box-shadow 0.3s ease;
          box-shadow: var(--glass-shadow);
          width: auto;
          min-width: 600px;
          max-width: 90vw;
          justify-content: space-between;
          animation: slideUpCubic 0.6s var(--ease-spring) backwards 0.15s;
          background: var(--glass-bg);
          backdrop-filter: blur(30px);
          -webkit-backdrop-filter: blur(30px);
          border: 1px solid var(--glass-border);
        }

        .control-bar:hover {
            transform: translateX(-50%) translateY(-4px);
            box-shadow: 0 24px 60px rgba(0,0,0,0.4);
        }

        .control-group {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .control-label {
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--text-secondary);
          font-weight: 600;
        }

        .divider {
          width: 1px;
          height: 28px;
          background: var(--glass-border);
        }

        /* Play Toggle - Apple Style */
        .play-toggle {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          border: none;
          background: var(--text-primary);
          color: var(--bg-primary);
          font-size: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.25s var(--ease-smooth);
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }
        
        :global(.play-icon-offset) {
            margin-left: 2px;
        }

        .play-toggle:hover {
            transform: scale(1.06);
            box-shadow: 0 6px 20px rgba(0,0,0,0.2);
        }
        
        .play-toggle:active {
            transform: scale(0.95);
        }

        .play-toggle.active {
            background: var(--accent);
            color: white;
            box-shadow: 0 4px 20px var(--accent-glow);
        }

        /* Icon Buttons - Liquid Glass */
        .icon-btn {
            width: 44px;
            height: 44px;
            border-radius: var(--radius-md);
            border: none;
            background: transparent;
            color: var(--text-secondary);
            font-size: 18px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.2s var(--ease-smooth);
        }

        .icon-btn:hover {
            background: var(--accent-subtle);
            color: var(--text-primary);
            transform: scale(1.05);
        }

        .icon-btn:active {
            transform: scale(0.95);
        }

        .icon-btn.active {
            background: var(--accent);
            color: white;
            box-shadow: 0 4px 12px var(--accent-glow);
        }

        /* Voice Button */
        .voice-btn {
            width: 50px !important;
            height: 50px !important;
            border-radius: var(--radius-md) !important;
            background: var(--bg-tertiary);
        }

        .voice-btn:hover {
            background: var(--accent-subtle);
        }

        .voice-btn.active.recording {
            background: var(--error) !important;
            color: white !important;
            animation: pulseGlow 1.5s infinite;
        }

        /* Apple-Style Sliders */
        input[type=range] {
            -webkit-appearance: none;
            height: 4px;
            background: var(--bg-tertiary);
            border-radius: 2px;
            outline: none;
        }

        input[type=range]::-webkit-slider-thumb {
            -webkit-appearance: none;
            width: 18px;
            height: 18px;
            background: white;
            border-radius: 50%;
            box-shadow: 0 2px 8px rgba(0,0,0,0.2);
            cursor: pointer;
            transition: transform 0.15s ease;
        }

        input[type=range]::-webkit-slider-thumb:hover {
            transform: scale(1.1);
        }

        .slider-wrapper {
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .value-badge {
            font-size: 12px;
            font-weight: 600;
            color: var(--text-secondary);
            min-width: 36px;
            text-align: right;
            font-family: var(--font-mono);
        }
      `}</style>
        </div>
    );
};

export default ControlPanel;
