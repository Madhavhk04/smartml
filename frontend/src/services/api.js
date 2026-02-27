const API_URL = "http://localhost:8000";

export const runModel = async (datasetName) => {
    try {
        const response = await fetch(`${API_URL}/run-model`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ dataset_name: datasetName }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error("Error running model:", error);
        throw error;
    }
};

const RAG_API_URL = "http://localhost:8001/v1";

export const uploadRagDocument = async (file) => {
    try {
        const formData = new FormData();
        formData.append("file", file);

        const response = await fetch(`${RAG_API_URL}/ingest`, {
            method: "POST",
            body: formData,
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error("Error uploading RAG doc:", error);
        throw error;
    }
};

export const queryRagSystem = async (query) => {
    try {
        const response = await fetch(`${RAG_API_URL}/query`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ query: query, top_k: 5, rerank: true }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error("Error querying RAG system:", error);
        throw error;
    }
};
