import React from 'react';

const ResultsDisplay = ({ data }) => {
    if (!data) return null;

    const { problem_type, model_used, metrics, explanation, plot_base64 } = data;

    return (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in w-full max-w-6xl">
            {/* Left Column: Metrics & Explanation */}
            <div className="space-y-6">
                <div className="glass-panel p-6 rounded-2xl">
                    <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                        {model_used} Results
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                        {Object.entries(metrics).map(([key, value]) => (
                            <div key={key} className="glass-card p-4 rounded-xl text-center">
                                <div className="text-gray-400 text-sm uppercase tracking-wider">{key}</div>
                                <div className="text-2xl font-bold mt-1 text-white">{value}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="glass-panel p-6 rounded-2xl">
                    <h4 className="text-lg font-semibold mb-2 text-blue-300">AI Insight</h4>
                    <p className="text-gray-300 leading-relaxed font-light">
                        {explanation}
                    </p>
                </div>
            </div>

            {/* Right Column: Visualization */}
            <div className="glass-panel p-6 rounded-2xl flex items-center justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-blue-500/10 blur-3xl rounded-full group-hover:bg-blue-500/20 transition-all duration-700"></div>
                {plot_base64 && (
                    <img
                        src={`data:image/png;base64,${plot_base64}`}
                        alt="Model Visualization"
                        className="relative z-10 rounded-lg shadow-2xl max-h-[400px] w-auto object-contain hover:scale-105 transition-transform duration-500"
                    />
                )}
            </div>
        </div>
    );
};

export default ResultsDisplay;
