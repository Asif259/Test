import React from 'react';

/**
 * LoadingSpinner - A consistent loading spinner component for the application
 * 
 * @param {string} size - Size of the spinner: 'small', 'medium', 'large' (default: 'medium')
 * @param {string} message - Optional loading message to display
 * @param {boolean} fullScreen - Whether to display full screen with centered content
 * @param {string} color - The color of the spinner (default: 'var(--color-primary, #2563eb)')
 * @param {string} className - Additional CSS classes
 */
const LoadingSpinner = ({
    size = 'medium',
    message = '',
    fullScreen = false,
    color = '#5aa1e8',
    className = ''
}) => {
    // Map size props to pixel values for the CSS variable
    const sizeMap = {
        small: '16px',
        medium: '40px',
        large: '64px'
    };

    const containerSize = sizeMap[size] || sizeMap.medium;

    const spinnerContent = (
        <div className={`flex flex-col items-center justify-center`}>
            <div className="uib-container" style={{ '--uib-size': containerSize, '--uib-color': color }}>
                <div className="uib-dot"></div>
                <div className="uib-dot"></div>
                <div className="uib-dot"></div>
                <div className="uib-dot"></div>
                <div className="uib-dot"></div>
                <div className="uib-dot"></div>
            </div>

            {/* Inject styles for the spinner */}
            <style>{`
                .uib-container {
                    --uib-speed: 1.5s;
                    --dot-size: calc(var(--uib-size) * 0.12);
                    position: relative;
                    display: flex;
                    align-items: center;
                    justify-content: flex-start;
                    height: var(--uib-size);
                    width: var(--uib-size);
                    animation: smoothRotate calc(var(--uib-speed) * 1.8) linear infinite;
                }

                .uib-dot {
                    position: absolute;
                    top: 0;
                    left: 0;
                    display: flex;
                    align-items: flex-start;
                    justify-content: center;
                    height: 100%;
                    width: 100%;
                    animation: rotate var(--uib-speed) ease-in-out infinite;
                }

                .uib-dot::before {
                    content: '';
                    height: var(--dot-size);
                    width: var(--dot-size);
                    border-radius: 50%;
                    background-color: var(--uib-color);
                    transition: background-color 0.3s ease;
                }

                .uib-dot:nth-child(2),
                .uib-dot:nth-child(2)::before {
                    animation-delay: calc(var(--uib-speed) * -0.835 * 0.5);
                }

                .uib-dot:nth-child(3),
                .uib-dot:nth-child(3)::before {
                    animation-delay: calc(var(--uib-speed) * -0.668 * 0.5);
                }

                .uib-dot:nth-child(4),
                .uib-dot:nth-child(4)::before {
                    animation-delay: calc(var(--uib-speed) * -0.501 * 0.5);
                }

                .uib-dot:nth-child(5),
                .uib-dot:nth-child(5)::before {
                    animation-delay: calc(var(--uib-speed) * -0.334 * 0.5);
                }

                .uib-dot:nth-child(6),
                .uib-dot:nth-child(6)::before {
                    animation-delay: calc(var(--uib-speed) * -0.167 * 0.5);
                }

                @keyframes rotate {
                    0% {
                        transform: rotate(0deg);
                    }
                    65%,
                    100% {
                        transform: rotate(360deg);
                    }
                }

                @keyframes smoothRotate {
                    0% {
                        transform: rotate(0deg);
                    }
                    100% {
                        transform: rotate(360deg);
                    }
                }
            `}</style>

            {message && (
                <p className={`mt-4 text-gray-600 font-medium ${size === 'small' ? 'text-xs' : size === 'large' ? 'text-lg' : 'text-base'}`}>
                    {message}
                </p>
            )}
        </div>
    );

    if (fullScreen) {
        return (
            <div className={`fixed inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-50 ${className}`}>
                {spinnerContent}
            </div>
        );
    }

    if (size === 'large') {
        return (
            <div className={`min-h-[400px] w-full flex items-center justify-center font-nunito ${className}`}>
                {spinnerContent}
            </div>
        );
    }

    return (
        <div className={`flex items-center justify-center ${className}`}>
            {spinnerContent}
        </div>
    );
};

export default LoadingSpinner;
