import React, { useState } from 'react';
import DatasetCard from './components/DatasetCard';
import ResultsDisplay from './components/ResultsDisplay';
import RAGDashboard from './components/RAGDashboard';
import { runModel } from './services/api';
import { BrainCircuit, Home, Users, BarChart3, Binary, Loader2, Database } from 'lucide-react';

function App() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [selectedDataset, setSelectedDataset] = useState(null);
  const [error, setError] = useState(null);

  const datasets = [
    {
      id: "Titanic Dataset",
      title: "Titanic Survival",
      description: "Predict survival based on passenger data (Classification)",
      icon: <Users size={48} className="text-blue-400" />
    },
    {
      id: "House Price Dataset",
      title: "House Prices",
      description: "Estimate house values based on features (Regression)",
      icon: <Home size={48} className="text-purple-400" />
    },
    {
      id: "Customer Segmentation",
      title: "Customer Segments",
      description: "Group customers by spending habits (Clustering)",
      icon: <BarChart3 size={48} className="text-pink-400" />
    },
    {
      id: "Custom RAG",
      title: "Custom RAG",
      description: "Upload docs and ask questions (Retrieval-Augmented Generation)",
      icon: <Database size={48} className="text-green-400" />
    }
  ];

  const handleDatasetSelect = async (datasetId) => {
    setSelectedDataset(datasetId);
    setLoading(false);
    setError(null);
    setResults(null);

    // If it's Custom RAG, we don't need to call the standard ML backend
    if (datasetId === "Custom RAG") {
      return;
    }

    setLoading(true);
    try {
      const data = await runModel(datasetId);
      setResults(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white p-8">
      <div className="max-w-7xl mx-auto flex flex-col items-center">

        {/* Header */}
        <header className="mb-12 text-center animate-fade-in-down">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="p-3 bg-blue-500/20 rounded-full backdrop-blur-xl border border-blue-500/30">
              <BrainCircuit size={48} className="text-blue-400" />
            </div>
          </div>
          <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mb-4">
            SmartML Engine
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto font-light">
            Select a dataset to automatically train models, visualize patterns, and generate AI-driven insights.
          </p>
        </header>

        {/* Dataset Selection */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mb-12">
          {datasets.map((dataset) => (
            <DatasetCard
              key={dataset.id}
              title={dataset.title}
              description={dataset.description}
              icon={dataset.icon}
              active={selectedDataset === dataset.id}
              onClick={() => handleDatasetSelect(dataset.id)}
            />
          ))}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center p-12 animate-pulse">
            <Loader2 size={64} className="text-blue-400 animate-spin mb-4" />
            <p className="text-xl text-blue-300 font-medium tracking-wider">Training Intelligence Model...</p>
            <p className="text-sm text-gray-400 mt-2">Analyzing features • Optimizing hyperparameters • Generating insights</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-200 mb-8 max-w-lg text-center">
            <p>Error: {error}</p>
          </div>
        )}

        {/* Results Section */}
        {!loading && results && selectedDataset !== "Custom RAG" && (
          <ResultsDisplay data={results} />
        )}

        {/* Custom RAG Dashboard */}
        {!loading && selectedDataset === "Custom RAG" && (
          <RAGDashboard />
        )}

      </div>
    </div>
  );
}

export default App;
