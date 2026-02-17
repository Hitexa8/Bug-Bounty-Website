import React, { useState } from 'react';
import { AlertCircle, Upload, X, Loader } from 'lucide-react';
import { useBugService } from '../hooks/useServices';
import { useAuth } from '../context/AuthContext';

const ReportBugPage = () => {
  const { user } = useAuth();
  const { createBug } = useBugService();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    company: '',
    severity: 'medium',
    category: '',
    bountyAmount: 0,
    affectedUrl: '',
    proofOfConcept: '',
    impact: '',
    attachments: []
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');


  const companies = [
    'Tech Corp Inc',
    'CloudServices Ltd',
    'PaymentGateway Pro',
    'DataStorage Plus',
    'SecureBank Online'
  ];

  const vulnerabilityCategories = [
    'SQL Injection',
    'Cross-Site Scripting (XSS)',
    'CSRF Token Missing',
    'Authentication Bypass',
    'Authorization Flaw',
    'Sensitive Data Exposure',
    'Security Misconfiguration',
    'Insecure Deserialization',
    'XML External Entities',
    'Broken Access Control',
    'SSRF',
    'RCE',
    'Other'
  ];

  const severityLevels = [
    { value: 'Critical', label: 'Critical', color: 'bg-red-100 text-red-700' },
    { value: 'High', label: 'High', color: 'bg-orange-100 text-orange-700' },
    { value: 'Medium', label: 'Medium', color: 'bg-yellow-100 text-yellow-700' },
    { value: 'Low', label: 'Low', color: 'bg-blue-100 text-blue-700' },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setFormData(prev => ({
      ...prev,
      attachments: [...prev.attachments, ...files].slice(0, 5)
    }));
  };

  const removeAttachment = (index) => {
    setFormData(prev => ({
      ...prev,
      attachments: prev.attachments.filter((_, i) => i !== index)
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) newErrors.title = 'Vulnerability title is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.company) newErrors.company = 'Please select a company';
    if (!formData.category) newErrors.category = 'Vulnerability category is required';
    if (!formData.proofOfConcept.trim()) newErrors.proofOfConcept = 'Proof of concept is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setApiError('');
    
    try {
      const bugPayload = {
        title: formData.title,
        description: formData.description,
        severity: formData.severity,
        category: formData.category,
        bountyAmount: formData.bountyAmount ? parseInt(formData.bountyAmount) : undefined,
        affectedUrl: formData.affectedUrl || undefined,
        proofOfConcept: formData.proofOfConcept,
        impact: formData.impact || undefined,
        company: formData.company
      };

      const result = await createBug(bugPayload);

      if (result.success) {
        setSuccess(true);
        setFormData({
          title: '',
          description: '',
          company: '',
          severity: 'medium',
          category: '',
          bountyAmount: 0,
          affectedUrl: '',
          proofOfConcept: '',
          impact: '',
          attachments: []
        });
        
        setTimeout(() => setSuccess(false), 5000);
      } else {
        setApiError(result.error || 'Failed to submit bug report. Please try again.');
      }
    } catch (error) {
      setApiError('An error occurred while submitting your report. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-20 pb-12 px-4 lg:px-8 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Report Vulnerability</h1>
          <p className="text-gray-600">Help companies fix security vulnerabilities. Fill out the form below with detailed information about the vulnerability you discovered.</p>
        </div>

        {/* Success Message */}
        {success && (
          <div className="card-elevated mb-8 border-l-4 border-green-500 bg-green-50">
            <div className="flex items-center gap-3">
              <div className="text-2xl">✓</div>
              <div>
                <h3 className="font-bold text-green-900">Vulnerability Report Submitted!</h3>
                <p className="text-sm text-green-700">Thank you for helping improve security. Our team will review your report shortly.</p>
              </div>
            </div>
          </div>
        )}

        {/* API Error Message */}
        {apiError && (
          <div className="card-elevated mb-8 border-l-4 border-red-500 bg-red-50">
            <div className="flex items-center gap-3">
              <div className="text-2xl">✗</div>
              <div>
                <h3 className="font-bold text-red-900">Submission Failed</h3>
                <p className="text-sm text-red-700">{apiError}</p>
              </div>
            </div>
          </div>
        )}

        {/* Form Card */}
        <div className="card-elevated mb-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Alert Box */}
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg flex gap-3">
              <AlertCircle size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-700">
                <strong>Important:</strong> Please provide as much detail as possible to help the company understand and fix the issue. Do not share this information publicly.
              </div>
            </div>

            {/* Vulnerability Title */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Vulnerability Title <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="e.g., SQL Injection in Login Form"
                className={`input-field ${errors.title ? 'border-red-500' : ''}`}
                disabled={loading}
              />
              {errors.title && <p className="text-red-600 text-sm mt-1">{errors.title}</p>}
            </div>

            {/* Company, bountyAmount & Severity */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Affected Company <span className="text-red-600">*</span>
                </label>
                <select
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className={`input-field ${errors.company ? 'border-red-500' : ''}`}
                  disabled={loading}
                >
                  <option value="">Select a company...</option>
                  {companies.map(company => (
                    <option key={company} value={company}>{company}</option>
                  ))}
                </select>
                {errors.company && <p className="text-red-600 text-sm mt-1">{errors.company}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Bounty Amount ($)
                </label>
                <input
                  type="number"
                  name="bountyAmount"
                  value={formData.bountyAmount}
                  onChange={handleInputChange}
                  placeholder="e.g., 1500"
                  min="0"
                  className="input-field"
                  disabled={loading}
                />
              </div>
            </div>

            {/* Severity */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Severity Level
              </label>
              <div className="flex gap-2 flex-wrap">
                {severityLevels.map(level => (
                  <button
                    key={level.value}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, severity: level.value }))}
                    disabled={loading}
                    className={`px-4 py-2 rounded-lg font-medium transition ${
                      formData.severity === level.value
                        ? level.color
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {level.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Category & URL */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Vulnerability Category <span className="text-red-600">*</span>
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className={`input-field ${errors.category ? 'border-red-500' : ''}`}
                  disabled={loading}
                >
                  <option value="">Select category...</option>
                  {vulnerabilityCategories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                {errors.category && <p className="text-red-600 text-sm mt-1">{errors.category}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Affected URL/Endpoint
                </label>
                <input
                  type="text"
                  name="affectedUrl"
                  value={formData.affectedUrl}
                  onChange={handleInputChange}
                  placeholder="https://example.com/vulnerable-endpoint"
                  className="input-field"
                  disabled={loading}
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Detailed Description <span className="text-red-600">*</span>
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Provide a detailed description of the vulnerability. Include:
- How you discovered it
- What systems/components are affected
- Technical details of the vulnerability
- Any prerequisites needed to exploit it"
                rows="6"
                className={`input-field ${errors.description ? 'border-red-500' : ''}`}
                disabled={loading}
              />
              {errors.description && <p className="text-red-600 text-sm mt-1">{errors.description}</p>}
            </div>

            {/* Proof of Concept */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Proof of Concept <span className="text-red-600">*</span>
              </label>
              <textarea
                name="proofOfConcept"
                value={formData.proofOfConcept}
                onChange={handleInputChange}
                placeholder="Step-by-step instructions to reproduce the vulnerability"
                rows="5"
                className={`input-field ${errors.proofOfConcept ? 'border-red-500' : ''}`}
                disabled={loading}
              />
              {errors.proofOfConcept && <p className="text-red-600 text-sm mt-1">{errors.proofOfConcept}</p>}
            </div>

            {/* Impact Assessment */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Impact Assessment
              </label>
              <textarea
                name="impact"
                value={formData.impact}
                onChange={handleInputChange}
                placeholder="Describe the potential impact of this vulnerability"
                rows="4"
                className="input-field"
                disabled={loading}
              />
            </div>

            {/* File Attachments */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Attachments (Screenshots, Videos, etc.)
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary-500 transition cursor-pointer">
                <input
                  type="file"
                  multiple
                  onChange={handleFileChange}
                  className="hidden"
                  id="file-upload"
                  accept="image/*,video/*,.pdf,.txt,.log"
                  disabled={loading}
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <Upload size={24} className="mx-auto text-gray-400 mb-2" />
                  <p className="text-sm font-medium text-gray-700">Click to upload or drag and drop</p>
                  <p className="text-xs text-gray-600">PNG, JPG, GIF, PDF, TXT, LOG, MP4 (max 5 files)</p>
                </label>
              </div>

              {/* Uploaded Files */}
              {formData.attachments.length > 0 && (
                <div className="mt-4 space-y-2">
                  {formData.attachments.map((file, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                      <span className="text-sm text-gray-700">{file.name}</span>
                      <button
                        type="button"
                        onClick={() => removeAttachment(idx)}
                        className="text-red-600 hover:text-red-700"
                        disabled={loading}
                      >
                        <X size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="flex gap-4 pt-4 border-t border-gray-200">
              <button
                type="submit"
                className="btn btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader size={18} className="animate-spin" />
                    Submitting...
                  </>
                ) : (
                  'Submit Vulnerability Report'
                )}
              </button>
              <button
                type="reset"
                className="btn btn-outline"
                disabled={loading}
              >
                Clear Form
              </button>
            </div>
          </form>
        </div>

        {/* Guidelines */}
        <div className="card-elevated">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Reporting Guidelines</h3>
          <div className="space-y-3 text-sm text-gray-700">
            <div className="flex gap-3">
              <span className="text-blue-600 font-bold">•</span>
              <p>Be as specific as possible about the vulnerability and how to reproduce it</p>
            </div>
            <div className="flex gap-3">
              <span className="text-blue-600 font-bold">•</span>
              <p>Do not access data beyond what is necessary to confirm the vulnerability</p>
            </div>
            <div className="flex gap-3">
              <span className="text-blue-600 font-bold">•</span>
              <p>Do not share the vulnerability publicly until the company has fixed it</p>
            </div>
            <div className="flex gap-3">
              <span className="text-blue-600 font-bold">•</span>
              <p>Include screenshots or videos to help demonstrate the issue</p>
            </div>
            <div className="flex gap-3">
              <span className="text-blue-600 font-bold">•</span>
              <p>Reports with better quality information typically receive higher rewards</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportBugPage;
