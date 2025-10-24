import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import Header from '../components/Header';

export default function Home() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [uploadStatus, setUploadStatus] = useState('');
  const navigate = useNavigate();

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (file.type.startsWith('image/')) {
        setSelectedImage(URL.createObjectURL(file));
        setUploadStatus('success');
        setTimeout(() => setUploadStatus(''), 3000);
      } else {
        setUploadStatus('error');
      }
    }
  };

  const handleBookService = () => {
    navigate('/book');
  };

  const commonFaults = [
    {
      title: "Hot Spots",
      description: "Localized overheating causing cell damage and reduced efficiency",
      symptoms: ["Discolored patches", "Reduced output", "Physical damage to cells"]
    },
    {
      title: "Micro-cracks",
      description: "Small cracks in solar cells that expand over time",
      symptoms: ["Reduced performance", "Visible hairline cracks", "Potential safety hazards"]
    },
    {
      title: "PID Effect",
      description: "Potential Induced Degradation causing power loss",
      symptoms: ["Gradual power loss", "Voltage mismatch", "System underperformance"]
    },
    {
      title: "Delamination",
      description: "Separation of layers in the solar panel",
      symptoms: ["Bubbles on surface", "Moisture ingress", "Reduced transparency"]
    }
  ];

  return (
    <div className="page page-home min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-600 to-green-500 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Welcome to SolarRepair
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Advanced solar panel fault detection, comprehensive repairs, and professional service booking
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {/* <button
                onClick={() => navigate('/detect')}
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
              >
                Detect Fault Now
              </button> */}
              <button 
                onClick={handleBookService}
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors duration-200"
              >
                Book Service
              </button>
            </div>
          </div>
        </section>

        {/* Image Upload Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-4">Upload Solar Panel Image</h2>
              <p className="text-gray-600 text-center mb-8 max-w-2xl mx-auto">
                Upload a clear image of your solar panel for AI-powered fault detection and analysis
              </p>
              
              <div className="bg-white rounded-xl shadow-lg p-8 border-2 border-dashed border-gray-300">
                <div className="text-center">
                  {/* Upload Area */}
                  <div className={`mb-6 ${selectedImage ? 'hidden' : 'block'}`}>
                    <div className="border-2 border-dashed border-gray-400 rounded-lg p-12 mb-6 hover:border-blue-500 transition-colors duration-200">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        id="image-upload"
                      />
                      <label htmlFor="image-upload" className="cursor-pointer">
                        <div className="flex flex-col items-center justify-center">
                          <svg className="w-16 h-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <p className="text-lg font-semibold text-gray-700 mb-2">Upload Solar Panel Image</p>
                          <p className="text-gray-500">PNG, JPG, JPEG up to 10MB</p>
                          <button className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200">
                            Choose File
                          </button>
                        </div>
                      </label>
                    </div>
                  </div>

                  {/* Preview Area */}
                  {selectedImage && (
                    <div className="mb-6">
                      <h3 className="text-xl font-semibold mb-4">Image Preview</h3>
                      <div className="relative inline-block">
                        <img 
                          src={selectedImage} 
                          alt="Uploaded solar panel" 
                          className="max-w-full h-auto max-h-80 rounded-lg shadow-md"
                        />
                        <button
                          onClick={() => setSelectedImage(null)}
                          className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors duration-200"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Upload Status */}
                  {uploadStatus === 'success' && (
                    <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
                      Image uploaded successfully! Analyzing for faults...
                    </div>
                  )}
                  {uploadStatus === 'error' && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                      Please upload a valid image file (PNG, JPG, JPEG)
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-4 justify-center">
                    {selectedImage && (
                      <>
                        <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200">
                          Analyze Image
                        </button>
                        <button 
                          onClick={() => setSelectedImage(null)}
                          className="bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors duration-200"
                        >
                          Upload New
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Common Faults Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-4">Common Solar Panel Faults</h2>
            <p className="text-gray-600 text-center mb-12 max-w-3xl mx-auto">
              Understanding common solar panel issues helps in early detection and prevention of major damages
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
              {commonFaults.map((fault, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200">
                  <h3 className="text-xl font-bold text-blue-600 mb-3">{fault.title}</h3>
                  <p className="text-gray-700 mb-4">{fault.description}</p>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Common Symptoms:</h4>
                    <ul className="list-disc list-inside space-y-1">
                      {fault.symptoms.map((symptom, idx) => (
                        <li key={idx} className="text-gray-600">{symptom}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">AI-Powered Detection</h3>
                <p className="text-gray-600">Advanced machine learning algorithms accurately identify solar panel faults</p>
              </div>
              
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Expert Repairs</h3>
                <p className="text-gray-600">Certified technicians provide reliable repair services with warranty</p>
              </div>
              
              <div className="text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Easy Booking</h3>
                <p className="text-gray-600">Schedule service appointments online with our convenient booking system</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}