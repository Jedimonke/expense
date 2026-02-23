'use client';

export default function KDLogo({ size = 40 }: { size?: number }) {
    const id = `kd-logo-${size}`; // SVG gradient ID 충돌 방지

    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 100 100"
            xmlns="http://www.w3.org/2000/svg"
            style={{ flexShrink: 0, display: 'block' }}
            aria-label="KUMDONG Logo"
        >
            <defs>
                {/* 배경 그라데이션: 고급 레드 */}
                <linearGradient id={`${id}-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#c0392b" />
                    <stop offset="100%" stopColor="#8B0000" />
                </linearGradient>

                {/* 빛 반사 효과 */}
                <linearGradient id={`${id}-shine`} x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
                    <stop offset="50%" stopColor="rgba(255,255,255,0)" />
                </linearGradient>

                {/* 사선 줄무늬 패턴 (클립용) */}
                <pattern
                    id={`${id}-stripes`}
                    x="0"
                    y="0"
                    width="18"
                    height="18"
                    patternUnits="userSpaceOnUse"
                    patternTransform="rotate(-45)"
                >
                    <rect width="18" height="18" fill="none" />
                    <rect width="2.5" height="18" fill="rgba(255,255,255,0.12)" />
                </pattern>

                {/* 드롭 쉐도우 필터 */}
                <filter id={`${id}-shadow`} x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="rgba(0,0,0,0.35)" />
                </filter>

                {/* 텍스트 inner glow */}
                <filter id={`${id}-glow`} x="-10%" y="-10%" width="120%" height="120%">
                    <feGaussianBlur stdDeviation="1.5" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>

                <clipPath id={`${id}-clip`}>
                    <rect x="0" y="0" width="100" height="100" rx="10" ry="10" />
                </clipPath>
            </defs>

            {/* 전체 그룹 - 드롭쉐도우 */}
            <g filter={`url(#${id}-shadow)`}>
                {/* 배경 사각형 (둥근 모서리) */}
                <rect
                    x="0" y="0" width="100" height="100"
                    rx="10" ry="10"
                    fill={`url(#${id}-bg)`}
                />

                {/* 사선 줄무늬 오버레이 (배경 위에) */}
                <rect
                    x="0" y="0" width="100" height="100"
                    rx="10" ry="10"
                    fill={`url(#${id}-stripes)`}
                    clipPath={`url(#${id}-clip)`}
                />

                {/* 상단 빛 반사 */}
                <rect
                    x="0" y="0" width="100" height="50"
                    rx="10" ry="10"
                    fill={`url(#${id}-shine)`}
                    clipPath={`url(#${id}-clip)`}
                />

                {/* 좌측 하이라이트 라인 */}
                <rect
                    x="0" y="0" width="2" height="100"
                    rx="1"
                    fill="rgba(255,255,255,0.15)"
                    clipPath={`url(#${id}-clip)`}
                />

                {/* 테두리 */}
                <rect
                    x="0.75" y="0.75" width="98.5" height="98.5"
                    rx="9.5" ry="9.5"
                    fill="none"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="1.5"
                />
            </g>

            {/* KD 텍스트 - SVG text로 선명하게 */}
            <text
                x="50"
                y="68"
                textAnchor="middle"
                fill="white"
                fontSize="54"
                fontWeight="900"
                fontFamily="'Arial Black', 'Arial', sans-serif"
                letterSpacing="-2"
                style={{ userSelect: 'none' }}
                filter={`url(#${id}-glow)`}
            >
                KD
            </text>

            {/* 하단 장식 라인 */}
            <rect
                x="22" y="76" width="56" height="2.5"
                rx="1.25"
                fill="rgba(255,255,255,0.35)"
            />
        </svg>
    );
}
