import { useState } from 'react';

const JOINTS = [
  // TMJ / Mouth opening on both sides
  { id: 'tmj_r', label: 'Right TMJ / Mouth Opening', cx: 135, cy: 48, r: 3.8 },
  { id: 'tmj_l', label: 'Left TMJ / Mouth Opening', cx: 165, cy: 48, r: 3.8 },

  // Spine & pelvis
  { id: 'cervical', label: 'Cervical Spine', cx: 150, cy: 78, r: 5 },
  { id: 'dorsal', label: 'Dorsal Spine', cx: 150, cy: 108, r: 5 },
  { id: 'lumbar', label: 'Lumbar Spine', cx: 150, cy: 138, r: 5 },
  { id: 'sacroiliac_r', label: 'Right Sacroiliac', cx: 136, cy: 162, r: 4.5 },
  { id: 'sacroiliac_l', label: 'Left Sacroiliac', cx: 164, cy: 162, r: 4.5 },
  { id: 'coccyx', label: 'Coccyx', cx: 150, cy: 176, r: 4.5 },

  // Right arm (viewer left) & right hand (MCP + PIP/DIP across 5 digits)
  { id: 'shoulder_r', label: 'Right Shoulder', cx: 112, cy: 72, r: 5.5 },
  { id: 'elbow_r', label: 'Right Elbow', cx: 90, cy: 118, r: 5 },
  { id: 'wrist_r', label: 'Right Wrist', cx: 74, cy: 160, r: 4.8 },

  // Right Digit 1 (thumb)
  { id: 'hand_r_d1_mcp', label: 'Right Thumb MCP', cx: 90, cy: 174, r: 3.2 },
  { id: 'hand_r_d1_ip', label: 'Right Thumb IP', cx: 101, cy: 183, r: 3 },
  // Right Digit 2 (index)
  { id: 'hand_r_d2_mcp', label: 'Right Index MCP', cx: 81, cy: 178, r: 3.2 },
  { id: 'hand_r_d2_pip', label: 'Right Index PIP', cx: 87, cy: 190, r: 3 },
  { id: 'hand_r_d2_dip', label: 'Right Index DIP', cx: 91, cy: 200, r: 2.8 },
  // Right Digit 3 (middle)
  { id: 'hand_r_d3_mcp', label: 'Right Middle MCP', cx: 73, cy: 180, r: 3.2 },
  { id: 'hand_r_d3_pip', label: 'Right Middle PIP', cx: 74, cy: 193, r: 3 },
  { id: 'hand_r_d3_dip', label: 'Right Middle DIP', cx: 75, cy: 204, r: 2.8 },
  // Right Digit 4 (ring)
  { id: 'hand_r_d4_mcp', label: 'Right Ring MCP', cx: 65, cy: 178, r: 3.2 },
  { id: 'hand_r_d4_pip', label: 'Right Ring PIP', cx: 61, cy: 190, r: 3 },
  { id: 'hand_r_d4_dip', label: 'Right Ring DIP', cx: 58, cy: 200, r: 2.8 },
  // Right Digit 5 (pinky)
  { id: 'hand_r_d5_mcp', label: 'Right Pinky MCP', cx: 57, cy: 174, r: 3.2 },
  { id: 'hand_r_d5_pip', label: 'Right Pinky PIP', cx: 49, cy: 184, r: 3 },
  { id: 'hand_r_d5_dip', label: 'Right Pinky DIP', cx: 43, cy: 192, r: 2.8 },

  // Left arm (viewer right) & left hand (MCP + PIP/DIP across 5 digits)
  { id: 'shoulder_l', label: 'Left Shoulder', cx: 188, cy: 72, r: 5.5 },
  { id: 'elbow_l', label: 'Left Elbow', cx: 210, cy: 118, r: 5 },
  { id: 'wrist_l', label: 'Left Wrist', cx: 226, cy: 160, r: 4.8 },

  // Left Digit 1 (thumb)
  { id: 'hand_l_d1_mcp', label: 'Left Thumb MCP', cx: 210, cy: 174, r: 3.2 },
  { id: 'hand_l_d1_ip', label: 'Left Thumb IP', cx: 199, cy: 183, r: 3 },
  // Left Digit 2 (index)
  { id: 'hand_l_d2_mcp', label: 'Left Index MCP', cx: 219, cy: 178, r: 3.2 },
  { id: 'hand_l_d2_pip', label: 'Left Index PIP', cx: 213, cy: 190, r: 3 },
  { id: 'hand_l_d2_dip', label: 'Left Index DIP', cx: 209, cy: 200, r: 2.8 },
  // Left Digit 3 (middle)
  { id: 'hand_l_d3_mcp', label: 'Left Middle MCP', cx: 227, cy: 180, r: 3.2 },
  { id: 'hand_l_d3_pip', label: 'Left Middle PIP', cx: 226, cy: 193, r: 3 },
  { id: 'hand_l_d3_dip', label: 'Left Middle DIP', cx: 225, cy: 204, r: 2.8 },
  // Left Digit 4 (ring)
  { id: 'hand_l_d4_mcp', label: 'Left Ring MCP', cx: 235, cy: 178, r: 3.2 },
  { id: 'hand_l_d4_pip', label: 'Left Ring PIP', cx: 239, cy: 190, r: 3 },
  { id: 'hand_l_d4_dip', label: 'Left Ring DIP', cx: 242, cy: 200, r: 2.8 },
  // Left Digit 5 (pinky)
  { id: 'hand_l_d5_mcp', label: 'Left Pinky MCP', cx: 243, cy: 174, r: 3.2 },
  { id: 'hand_l_d5_pip', label: 'Left Pinky PIP', cx: 251, cy: 184, r: 3 },
  { id: 'hand_l_d5_dip', label: 'Left Pinky DIP', cx: 257, cy: 192, r: 2.8 },

  // Right leg (viewer left) & right foot (MTP + IP across 5 toes)
  { id: 'hip_r', label: 'Right Hip', cx: 124, cy: 188, r: 5.5 },
  { id: 'knee_r', label: 'Right Knee', cx: 118, cy: 252, r: 5.5 },
  { id: 'ankle_r', label: 'Right Ankle', cx: 112, cy: 312, r: 4.8 },

  { id: 'foot_r_d1_mtp', label: 'Right Hallux MTP', cx: 126, cy: 332, r: 3.2 },
  { id: 'foot_r_d1_ip', label: 'Right Hallux IP', cx: 132, cy: 344, r: 2.8 },
  { id: 'foot_r_d2_mtp', label: 'Right 2nd MTP', cx: 119, cy: 336, r: 3.2 },
  { id: 'foot_r_d2_ip', label: 'Right 2nd IP', cx: 122, cy: 349, r: 2.8 },
  { id: 'foot_r_d3_mtp', label: 'Right 3rd MTP', cx: 112, cy: 337, r: 3.2 },
  { id: 'foot_r_d3_ip', label: 'Right 3rd IP', cx: 112, cy: 350, r: 2.8 },
  { id: 'foot_r_d4_mtp', label: 'Right 4th MTP', cx: 105, cy: 336, r: 3.2 },
  { id: 'foot_r_d4_ip', label: 'Right 4th IP', cx: 102, cy: 348, r: 2.8 },
  { id: 'foot_r_d5_mtp', label: 'Right 5th MTP', cx: 98, cy: 332, r: 3.2 },
  { id: 'foot_r_d5_ip', label: 'Right 5th IP', cx: 92, cy: 343, r: 2.8 },

  // Left leg (viewer right) & left foot (MTP + IP across 5 toes)
  { id: 'hip_l', label: 'Left Hip', cx: 176, cy: 188, r: 5.5 },
  { id: 'knee_l', label: 'Left Knee', cx: 182, cy: 252, r: 5.5 },
  { id: 'ankle_l', label: 'Left Ankle', cx: 188, cy: 312, r: 4.8 },

  { id: 'foot_l_d1_mtp', label: 'Left Hallux MTP', cx: 174, cy: 332, r: 3.2 },
  { id: 'foot_l_d1_ip', label: 'Left Hallux IP', cx: 168, cy: 344, r: 2.8 },
  { id: 'foot_l_d2_mtp', label: 'Left 2nd MTP', cx: 181, cy: 336, r: 3.2 },
  { id: 'foot_l_d2_ip', label: 'Left 2nd IP', cx: 178, cy: 349, r: 2.8 },
  { id: 'foot_l_d3_mtp', label: 'Left 3rd MTP', cx: 188, cy: 337, r: 3.2 },
  { id: 'foot_l_d3_ip', label: 'Left 3rd IP', cx: 188, cy: 350, r: 2.8 },
  { id: 'foot_l_d4_mtp', label: 'Left 4th MTP', cx: 195, cy: 336, r: 3.2 },
  { id: 'foot_l_d4_ip', label: 'Left 4th IP', cx: 198, cy: 348, r: 2.8 },
  { id: 'foot_l_d5_mtp', label: 'Left 5th MTP', cx: 202, cy: 332, r: 3.2 },
  { id: 'foot_l_d5_ip', label: 'Left 5th IP', cx: 208, cy: 343, r: 2.8 },
];

const BodyChart = ({ jointStates, colorMap, onToggleJoint }) => {
  const [hoveredJoint, setHoveredJoint] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });

  const getJointFill = (jointId) => {
    const colorId = jointStates[jointId];
    if (!colorId || !colorMap[colorId]) return '#FFFFFF';
    return colorMap[colorId].hex;
  };

  const handleZoomIn = () =>
    setZoom((z) => Math.min(3, Number((z + 0.25).toFixed(2))));

  const handleZoomOut = () => {
    setZoom((z) => {
      const next = Math.max(0.8, Number((z - 0.25).toFixed(2)));
      if (next <= 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  const handleResetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleWheel = (event) => {
    event.preventDefault();
    if (event.deltaY < 0) {
      handleZoomIn();
    } else {
      handleZoomOut();
    }
  };

  const handleMouseDown = (event) => {
    if (event.button === 1 || (zoom > 1 && event.target.tagName === 'svg')) {
      setIsPanning(true);
      setPanStart({ x: event.clientX - pan.x, y: event.clientY - pan.y });
    }
  };

  const handleMouseMove = (event) => {
    if (!isPanning) return;
    setPan({
      x: event.clientX - panStart.x,
      y: event.clientY - panStart.y,
    });
  };

  const handleMouseUp = () => setIsPanning(false);

  return (
    <div className="relative w-full h-full flex flex-col bg-white border border-black rounded-2xl p-3 overflow-hidden">
      {/* Top bar: status label + zoom controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-200 z-10">
        <span className="text-xs font-semibold text-gray-700">
          {hoveredJoint
            ? `${hoveredJoint.label} — ${
                jointStates[hoveredJoint.id] &&
                colorMap[jointStates[hoveredJoint.id]]
                  ? colorMap[jointStates[hoveredJoint.id]].label
                  : 'Normal / Unmarked'
              }`
            : 'Click any joint to paint • Scroll or use buttons to zoom'}
        </span>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleZoomOut}
            aria-label="Zoom out"
            className="w-7 h-7 flex items-center justify-center border border-black rounded-lg text-xs font-bold hover:bg-[#E6EAEF] cursor-pointer"
          >
            −
          </button>
          <span className="px-2 text-xs font-mono font-semibold">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={handleZoomIn}
            aria-label="Zoom in"
            className="w-7 h-7 flex items-center justify-center border border-black rounded-lg text-xs font-bold hover:bg-[#E6EAEF] cursor-pointer"
          >
            +
          </button>
          <button
            type="button"
            onClick={handleResetView}
            className="px-2 h-7 border border-black rounded-lg text-[11px] font-semibold hover:bg-[#E6EAEF] cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Zoomable & pannable chart viewport */}
      <div
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        className="flex-1 w-full flex items-center justify-center overflow-hidden select-none"
      >
        <svg
          viewBox="0 0 300 370"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: 'center center',
          }}
          className="w-full h-full max-w-96 max-h-108 transition-transform duration-100"
          role="img"
          aria-label="Interactive rheumatic body chart"
        >
          {/* Head & torso silhouette */}
          <circle
            cx="150"
            cy="40"
            r="22"
            fill="#F8FAFC"
            stroke="#1E293B"
            strokeWidth="1.6"
          />
          <path
            d="M112 72 Q150 62 188 72 L176 184 Q150 192 124 184 Z"
            fill="#F8FAFC"
            stroke="#1E293B"
            strokeWidth="1.4"
          />

          {/* Spine guide */}
          <line
            x1="150"
            y1="62"
            x2="150"
            y2="176"
            stroke="#64748B"
            strokeWidth="1.4"
            strokeDasharray="3 2"
          />

          {/* Right arm & hand rays (MCP -> PIP -> DIP) */}
          <line x1="112" y1="72" x2="90" y2="118" stroke="#334155" strokeWidth="1.8" />
          <line x1="90" y1="118" x2="74" y2="160" stroke="#334155" strokeWidth="1.8" />
          <line x1="74" y1="160" x2="90" y2="174" stroke="#475569" strokeWidth="1.2" />
          <line x1="90" y1="174" x2="101" y2="183" stroke="#475569" strokeWidth="1.2" />

          <line x1="74" y1="160" x2="81" y2="178" stroke="#475569" strokeWidth="1.2" />
          <line x1="81" y1="178" x2="87" y2="190" stroke="#475569" strokeWidth="1.2" />
          <line x1="87" y1="190" x2="91" y2="200" stroke="#475569" strokeWidth="1.2" />

          <line x1="74" y1="160" x2="73" y2="180" stroke="#475569" strokeWidth="1.2" />
          <line x1="73" y1="180" x2="74" y2="193" stroke="#475569" strokeWidth="1.2" />
          <line x1="74" y1="193" x2="75" y2="204" stroke="#475569" strokeWidth="1.2" />

          <line x1="74" y1="160" x2="65" y2="178" stroke="#475569" strokeWidth="1.2" />
          <line x1="65" y1="178" x2="61" y2="190" stroke="#475569" strokeWidth="1.2" />
          <line x1="61" y1="190" x2="58" y2="200" stroke="#475569" strokeWidth="1.2" />

          <line x1="74" y1="160" x2="57" y2="174" stroke="#475569" strokeWidth="1.2" />
          <line x1="57" y1="174" x2="49" y2="184" stroke="#475569" strokeWidth="1.2" />
          <line x1="49" y1="184" x2="43" y2="192" stroke="#475569" strokeWidth="1.2" />

          {/* Left arm & hand rays (MCP -> PIP -> DIP) */}
          <line x1="188" y1="72" x2="210" y2="118" stroke="#334155" strokeWidth="1.8" />
          <line x1="210" y1="118" x2="226" y2="160" stroke="#334155" strokeWidth="1.8" />
          <line x1="226" y1="160" x2="210" y2="174" stroke="#475569" strokeWidth="1.2" />
          <line x1="210" y1="174" x2="199" y2="183" stroke="#475569" strokeWidth="1.2" />

          <line x1="226" y1="160" x2="219" y2="178" stroke="#475569" strokeWidth="1.2" />
          <line x1="219" y1="178" x2="213" y2="190" stroke="#475569" strokeWidth="1.2" />
          <line x1="213" y1="190" x2="209" y2="200" stroke="#475569" strokeWidth="1.2" />

          <line x1="226" y1="160" x2="227" y2="180" stroke="#475569" strokeWidth="1.2" />
          <line x1="227" y1="180" x2="226" y2="193" stroke="#475569" strokeWidth="1.2" />
          <line x1="226" y1="193" x2="225" y2="204" stroke="#475569" strokeWidth="1.2" />

          <line x1="226" y1="160" x2="235" y2="178" stroke="#475569" strokeWidth="1.2" />
          <line x1="235" y1="178" x2="239" y2="190" stroke="#475569" strokeWidth="1.2" />
          <line x1="239" y1="190" x2="242" y2="200" stroke="#475569" strokeWidth="1.2" />

          <line x1="226" y1="160" x2="243" y2="174" stroke="#475569" strokeWidth="1.2" />
          <line x1="243" y1="174" x2="251" y2="184" stroke="#475569" strokeWidth="1.2" />
          <line x1="251" y1="184" x2="257" y2="192" stroke="#475569" strokeWidth="1.2" />

          {/* Right leg & foot rays (MTP -> IP) */}
          <line x1="124" y1="188" x2="118" y2="252" stroke="#334155" strokeWidth="2" />
          <line x1="118" y1="252" x2="112" y2="312" stroke="#334155" strokeWidth="2" />

          <line x1="112" y1="312" x2="126" y2="332" stroke="#475569" strokeWidth="1.2" />
          <line x1="126" y1="332" x2="132" y2="344" stroke="#475569" strokeWidth="1.2" />

          <line x1="112" y1="312" x2="119" y2="336" stroke="#475569" strokeWidth="1.2" />
          <line x1="119" y1="336" x2="122" y2="349" stroke="#475569" strokeWidth="1.2" />

          <line x1="112" y1="312" x2="112" y2="337" stroke="#475569" strokeWidth="1.2" />
          <line x1="112" y1="337" x2="112" y2="350" stroke="#475569" strokeWidth="1.2" />

          <line x1="112" y1="312" x2="105" y2="336" stroke="#475569" strokeWidth="1.2" />
          <line x1="105" y1="336" x2="102" y2="348" stroke="#475569" strokeWidth="1.2" />

          <line x1="112" y1="312" x2="98" y2="332" stroke="#475569" strokeWidth="1.2" />
          <line x1="98" y1="332" x2="92" y2="343" stroke="#475569" strokeWidth="1.2" />

          {/* Left leg & foot rays (MTP -> IP) */}
          <line x1="176" y1="188" x2="182" y2="252" stroke="#334155" strokeWidth="2" />
          <line x1="182" y1="252" x2="188" y2="312" stroke="#334155" strokeWidth="2" />

          <line x1="188" y1="312" x2="174" y2="332" stroke="#475569" strokeWidth="1.2" />
          <line x1="174" y1="332" x2="168" y2="344" stroke="#475569" strokeWidth="1.2" />

          <line x1="188" y1="312" x2="181" y2="336" stroke="#475569" strokeWidth="1.2" />
          <line x1="181" y1="336" x2="178" y2="349" stroke="#475569" strokeWidth="1.2" />

          <line x1="188" y1="312" x2="188" y2="337" stroke="#475569" strokeWidth="1.2" />
          <line x1="188" y1="337" x2="188" y2="350" stroke="#475569" strokeWidth="1.2" />

          <line x1="188" y1="312" x2="195" y2="336" stroke="#475569" strokeWidth="1.2" />
          <line x1="195" y1="336" x2="198" y2="348" stroke="#475569" strokeWidth="1.2" />

          <line x1="188" y1="312" x2="202" y2="332" stroke="#475569" strokeWidth="1.2" />
          <line x1="202" y1="332" x2="208" y2="343" stroke="#475569" strokeWidth="1.2" />

          {/* Interactive joints */}
          {JOINTS.map((joint) => {
            const isHovered = hoveredJoint?.id === joint.id;
            const activeRadius = isHovered ? joint.r + 1.4 : joint.r;

            return (
              <g key={joint.id}>
                {isHovered && (
                  <circle
                    cx={joint.cx}
                    cy={joint.cy}
                    r={activeRadius + 2.2}
                    fill="none"
                    stroke="#0F172A"
                    strokeWidth="1"
                    opacity="0.45"
                    pointerEvents="none"
                  />
                )}
                <circle
                  cx={joint.cx}
                  cy={joint.cy}
                  r={activeRadius}
                  fill={getJointFill(joint.id)}
                  stroke="#0F172A"
                  strokeWidth="1.5"
                  className="cursor-pointer"
                  onClick={() => onToggleJoint(joint.id)}
                  onMouseEnter={() => setHoveredJoint(joint)}
                  onMouseLeave={() => setHoveredJoint(null)}
                />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

export default BodyChart;