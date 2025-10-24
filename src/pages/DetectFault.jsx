import React, {useState} from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Loader from '../components/Loader';

export default function DetectFault() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleDetect = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    // Placeholder: simulate detection
    setTimeout(() => {
      setLoading(false);
      setResult({fault: 'Battery', confidence: 0.87});
    }, 900);
  };

  return (
    <div className="page page-detect">
      <Header />
      <main className="container">
        <h2>Detect Fault</h2>
        <form onSubmit={handleDetect}>
          <p>Submit device details to run a quick diagnostic.</p>
          <button type="submit">Run Diagnostic</button>
        </form>

        {loading && <Loader />}
        {result && (
          <div className="result">
            <h3>Possible Fault: {result.fault}</h3>
            <p>Confidence: {(result.confidence * 100).toFixed(0)}%</p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
