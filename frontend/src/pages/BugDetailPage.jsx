import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MessageCircle, AlertCircle, Loader, ThumbsUp, ThumbsDown, Users } from 'lucide-react';
import { useBugService, useSubmissionService } from '../hooks/useServices';
import { useAuth } from '../context/AuthContext';

const BugDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { getBugById } = useBugService();
  const { createSubmission, getSubmissionsByBug, approveSubmission, rejectSubmission } = useSubmissionService();
  
  const [bug, setBug] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [userSubmission, setUserSubmission] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submissionsLoading, setSubmissionsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showSubmissionForm, setShowSubmissionForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState('');
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [reviewingSubmission, setReviewingSubmission] = useState(null);
  const [reviewFeedback, setReviewFeedback] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewingAction, setReviewingAction] = useState(null);
  const [formData, setFormData] = useState({
    description: '',
    proofFile: null
  });
  const [proofs, setProofs] = useState([]);
  const [proofInput, setProofInput] = useState('');

  // Helper functions to safely extract values
  const getValue = (val) => {
    if (typeof val === 'object' && val !== null) {
      return val.count || val.amount || val.name || val.label || val.value || val.text || 0;
    }
    return val || 0;
  };

  const getStringValue = (val) => {
    if (typeof val === 'object' && val !== null) {
      return val.name || val.label || val.value || val.text || '';
    }
    return String(val || '');
  };

  useEffect(() => {
    const fetchBug = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await getBugById(id);
        if (result.success) {
          setBug(result.data);
        } else {
          setError(result.error || 'Failed to load bug details');
        }
      } catch (err) {
        setError('An error occurred while loading the bug');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchBug();
    }
  }, [id, getBugById]);

  // Fetch submissions if user is bug creator
  useEffect(() => {
    const fetchSubmissions = async () => {
      // Debug: Log the comparison
      console.log('Checking if user is creator:', {
        userId: user?.id,
        bugCreatorId: bug?.creatorId,
        isCreator: String(user?.id) === String(bug?.creatorId)
      });

      // Use String comparison to handle UUID/String mismatches
      if (bug && user && String(user.id) === String(bug.creatorId)) {
        console.log('User is bug creator - fetching submissions');
        setSubmissionsLoading(true);
        try {
          const result = await getSubmissionsByBug(id);
          if (result.success) {
            setSubmissions(result.data || []);
          }
        } catch (err) {
          console.error('Failed to fetch submissions:', err);
        } finally {
          setSubmissionsLoading(false);
        }
      } else if (bug && user && String(user.id) !== String(bug.creatorId)) {
        // If user is NOT the bug creator, check if they have a submission for this bug
        console.log('User is not bug creator - checking their submission');
        setSubmissionsLoading(true);
        try {
          const result = await getSubmissionsByBug(id);
          if (result.success) {
            const allSubmissions = result.data || [];
            const userSub = allSubmissions.find(s => String(s.submitterId) === String(user.id));
            setUserSubmission(userSub || null);
          }
        } catch (err) {
          console.error('Failed to fetch user submission:', err);
        } finally {
          setSubmissionsLoading(false);
        }
      }
    };

    fetchSubmissions();
  }, [bug, user, id, getSubmissionsByBug]);

  const handleAddProof = () => {
    if (proofInput.trim()) {
      setProofs([...proofs, proofInput.trim()]);
      setProofInput('');
    }
  };

  const handleRemoveProof = (index) => {
    setProofs(proofs.filter((_, i) => i !== index));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.description.trim()) {
      setSubmissionError('Description is required');
      return;
    }

    setSubmitting(true);
    setSubmissionError('');
    
    try {
      const submissionPayload = {
        bugId: id,
        description: formData.description,
        ...(proofs.length > 0 && { proof: proofs })
      };

      const result = await createSubmission(submissionPayload);

      if (result.success) {
        setSubmissionSuccess(true);
        setFormData({
          description: '',
          proofFile: null
        });
        setProofs([]);
        setTimeout(() => {
          setShowSubmissionForm(false);
          setSubmissionSuccess(false);
        }, 2000);
      } else {
        setSubmissionError(result.error || 'Failed to submit. Please try again.');
      }
    } catch (err) {
      setSubmissionError('An error occurred. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleApproveSubmission = async () => {
    if (!reviewingSubmission || !reviewFeedback.trim()) {
      alert('Please enter feedback before approving');
      return;
    }

    setReviewingAction('approving');
    try {
      const result = await approveSubmission(reviewingSubmission.id, {
        feedback: reviewFeedback,
        rating: reviewRating
      });

      if (result.success) {
        // Remove the approved submission from the list
        setSubmissions(prev => prev.filter(s => s.id !== reviewingSubmission.id));
        alert('Submission approved successfully! Winner has been notified.');
        setReviewingSubmission(null);
        setReviewFeedback('');
        setReviewRating(5);
        
        // Refresh bug data to update status
        const bugResult = await getBugById(id);
        if (bugResult.success) {
          setBug(bugResult.data);
        }
      } else {
        alert(`Error: ${result.error}`);
      }
    } catch (err) {
      alert('An error occurred while approving the submission');
    } finally {
      setReviewingAction(null);
    }
  };

  const handleRejectSubmission = async () => {
    if (!reviewingSubmission || !reviewFeedback.trim()) {
      alert('Please enter feedback before rejecting');
      return;
    }

    setReviewingAction('rejecting');
    try {
      const result = await rejectSubmission(reviewingSubmission.id, {
        feedback: reviewFeedback
      });

      if (result.success) {
        // Update the submission in the list
        setSubmissions(prev => prev.map(s => 
          s.id === reviewingSubmission.id 
            ? { ...s, status: 'Rejected', feedback: reviewFeedback }
            : s
        ));
        alert('Submission rejected. Submitter has been notified.');
        setReviewingSubmission(null);
        setReviewFeedback('');
        setReviewRating(5);
      } else {
        alert(`Error: ${result.error}`);
      }
    } catch (err) {
      alert('An error occurred while rejecting the submission');
    } finally {
      setReviewingAction(null);
    }
  };

  return (
    <div className="pt-20 pb-12 px-4 lg:px-8 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <button 
          onClick={() => navigate('/bugs')}
          className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium mb-6 transition"
        >
          <ArrowLeft size={18} />
          Back to Bugs
        </button>

        {loading && (
          <div className="card-elevated text-center py-12">
            <Loader size={32} className="text-blue-600 mx-auto animate-spin mb-4" />
            <p className="text-gray-600">Loading bug details...</p>
          </div>
        )}

        {error && (
          <div className="card-elevated border-l-4 border-red-500 bg-red-50 mb-8">
            <p className="text-red-700 font-semibold">Error: {error}</p>
            <button className="btn btn-primary mt-4" onClick={() => navigate('/bugs')}>
              Return to Bugs
            </button>
          </div>
        )}

        {!loading && !error && bug && (
          <>
            {/* Main Content */}
            <div className="card-elevated mb-8">
              {/* Header */}
              <div className="mb-8 pb-8 border-b border-gray-200">
                <div className="flex items-start gap-4 mb-4">
                  <span className={`badge ${
                    getStringValue(bug.severity).toUpperCase() === 'CRITICAL' ? 'badge-danger' :
                    getStringValue(bug.severity).toUpperCase() === 'HIGH' ? 'badge-warning' :
                    'badge-success'
                  }`}>
                    {getStringValue(bug.severity).toUpperCase() || 'UNKNOWN'}
                  </span>
                  <span className={`badge ${
                    getStringValue(bug.status).toUpperCase() === 'OPEN' ? 'badge-success' :
                    getStringValue(bug.status).toUpperCase() === 'IN_REVIEW' ? 'badge-warning' :
                    'badge-secondary'
                  }`}>
                    {getStringValue(bug.status).toUpperCase().replace('_', ' ') || 'UNKNOWN'}
                  </span>
                </div>
                <h1 className="text-4xl font-bold text-gray-900 mb-4">{getStringValue(bug.title)}</h1>
                <p className="text-gray-600 text-lg">{getStringValue(bug.description)}</p>
              </div>

              {/* Bug Details */}
              <div className="grid md:grid-cols-2 gap-8 mb-8 pb-8 border-b border-gray-200">
                <div>
                  <h3 className="font-semibold text-gray-700 mb-4">Vulnerability Details</h3>
                  <dl className="space-y-4">
                    <div>
                      <dt className="text-sm text-gray-600">Bounty Amount</dt>
                      <dd className="text-2xl font-bold text-primary-600 mt-1">${getValue(bug.bountyAmount) || 0}</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-gray-600">Severity Level</dt>
                      <dd className="text-lg font-semibold text-red-600 mt-1">{getStringValue(bug.severity).toUpperCase() || 'N/A'}</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-gray-600">Status</dt>
                      <dd className="text-lg font-semibold text-green-600 mt-1">{getStringValue(bug.status).toUpperCase().replace('_', ' ') || 'N/A'}</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-gray-600">Category</dt>
                      <dd className="text-lg font-semibold text-gray-900 mt-1">{getStringValue(bug.category) || 'N/A'}</dd>
                    </div>
                  </dl>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-700 mb-4">Statistics</h3>
                  <dl className="space-y-4">
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <dt className="text-sm text-gray-600">Total Submissions</dt>
                      <dd className="text-3xl font-bold text-gray-900 mt-2">{bug.submissionCount || bug.submissions?.length || 0}</dd>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <dt className="text-sm text-gray-600">Company</dt>
                      <dd className="text-lg font-semibold text-gray-900 mt-2">{getStringValue(bug.company) || 'N/A'}</dd>
                    </div>
                  </dl>
                </div>
              </div>

              {/* Creator Info */}
              {String(user?.id) === String(bug?.creatorId) && (
                <div className="mb-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-blue-900 font-semibold">
                    👤 You are the creator of this bug. You can review and approve submissions below.
                  </p>
                </div>
              )}

              {/* Detailed Description */}
              <div className="mb-8 pb-8 border-b border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Details</h3>
                <div className="space-y-4 text-gray-600">
                  <p>{getStringValue(bug.description)}</p>
                  {bug.affectedUrl && (
                    <div>
                      <strong>Affected URL:</strong>
                      <p className="text-sm mt-1">{getStringValue(bug.affectedUrl)}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Requirements */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Required for Acceptance</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <AlertCircle size={20} className="text-yellow-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">Proof of concept must demonstrate the vulnerability without causing data loss</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <AlertCircle size={20} className="text-yellow-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">Screenshots or videos showing the exploitation must be provided</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <AlertCircle size={20} className="text-yellow-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">Recommended fix or mitigation strategy should be included</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Submission Form */}
            {user && user.id !== bug.creatorId && (
              <div className="card-elevated">
                {/* Bug is closed */}
                {(bug.winnerId || bug.status === 'Closed' || String(bug.status).toUpperCase() === 'CLOSED') && (
                  <div className="border-l-4 border-gray-500 bg-gray-50 p-4 rounded mb-6">
                    <p className="text-gray-700 font-semibold">🏁 This bug has been closed with a winner chosen.</p>
                  </div>
                )}

                {/* User already submitted */}
                {userSubmission && !userSubmission.isWinner && String(userSubmission.status).toUpperCase() !== 'REJECTED' && (
                  <div className="border-l-4 border-yellow-500 bg-yellow-50 p-4 rounded mb-6">
                    <p className="text-yellow-700 font-semibold">⏳ Your submission is pending review.</p>
                    <p className="text-sm text-yellow-600 mt-1">The bug creator will review it soon.</p>
                  </div>
                )}

                {/* User was the winner */}
                {userSubmission?.isWinner && (
                  <div className="border-l-4 border-green-500 bg-green-50 p-4 rounded mb-6">
                    <p className="text-green-700 font-semibold">🎉 Congratulations! Your submission was approved!</p>
                    <p className="text-sm text-green-600 mt-1">You have been awarded the bounty.</p>
                  </div>
                )}

                {/* User submission was rejected */}
                {userSubmission && String(userSubmission.status).toUpperCase() === 'REJECTED' && (
                  <div className="border-l-4 border-red-500 bg-red-50 p-4 rounded mb-6">
                    <p className="text-red-700 font-semibold">Your submission was not accepted.</p>
                    {userSubmission.feedback && (
                      <p className="text-sm text-red-600 mt-1"><strong>Feedback:</strong> {getStringValue(userSubmission.feedback)}</p>
                    )}
                  </div>
                )}

                {/* Show form only if user hasn't submitted and bug is not closed */}
                {!userSubmission && !bug.winnerId && bug.status !== 'Closed' && String(bug.status).toUpperCase() !== 'CLOSED' && (
                  <>
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-2xl font-bold text-gray-900">Submit Your Findings</h2>
                      {!showSubmissionForm && (
                        <button
                          onClick={() => setShowSubmissionForm(true)}
                          className="btn-primary btn-sm"
                        >
                          Submit Report
                        </button>
                      )}
                    </div>

                    {submissionSuccess && (
                      <div className="border-l-4 border-green-500 bg-green-50 p-4 mb-4 rounded">
                        <p className="text-green-700 font-semibold">✓ Submission created successfully!</p>
                      </div>
                    )}

                    {submissionError && (
                      <div className="border-l-4 border-red-500 bg-red-50 p-4 mb-4 rounded">
                        <p className="text-red-700 font-semibold">Error: {submissionError}</p>
                      </div>
                    )}

                    {showSubmissionForm && (
                      <form onSubmit={handleSubmit} className="space-y-4 border-t border-gray-200 pt-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Description of Fix
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Describe how you found the vulnerability, steps to reproduce, and how to fix it..."
                      className="input-field resize-none"
                      rows="6"
                      required
                      disabled={submitting}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      📎 Proof (Images / Video Links / Sample Files)
                    </label>
                    <div className="space-y-3">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={proofInput}
                          onChange={(e) => setProofInput(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddProof())}
                          placeholder="e.g., https://example.com/screenshot.jpg or /var/www/sample.txt"
                          className="input-field flex-1"
                          disabled={submitting}
                        />
                        <button
                          type="button"
                          onClick={handleAddProof}
                          className="btn-secondary px-6"
                          disabled={submitting || !proofInput.trim()}
                        >
                          Add
                        </button>
                      </div>
                      
                      {proofs.length > 0 && (
                        <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                          <p className="text-sm font-semibold text-gray-700 mb-3">Proofs ({proofs.length}):</p>
                          <ul className="space-y-2">
                            {proofs.map((proof, index) => (
                              <li key={index} className="flex items-center justify-between bg-white p-2 rounded border border-gray-200">
                                <span className="text-sm text-gray-600 truncate">{proof}</span>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveProof(index)}
                                  className="text-red-500 hover:text-red-700 font-medium text-sm ml-2"
                                  disabled={submitting}
                                >
                                  ✕
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button 
                      type="submit" 
                      className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      disabled={submitting}
                    >
                      {submitting ? (
                        <>
                          <Loader size={18} className="animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        'Submit Report'
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowSubmissionForm(false);
                        setProofs([]);
                        setProofInput('');
                      }}
                      className="btn-secondary flex-1"
                      disabled={submitting}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
                    )}

                    {!showSubmissionForm && (
                      <div className="text-center py-8">
                        <MessageCircle size={48} className="text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-600">Ready to submit your findings?</p>
                        <button
                          onClick={() => setShowSubmissionForm(true)}
                          className="btn-primary mt-4 inline-flex"
                        >
                          Start Submission
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}

            {/* Submissions Review Section - Only for Bug Creator */}
            {user && String(user.id) === String(bug.creatorId) && (
              <div className="card-elevated mt-8">
                <div className="flex items-center gap-3 mb-6">
                  <Users size={24} className="text-primary-600" />
                  <h2 className="text-2xl font-bold text-gray-900">Review Submissions</h2>
                  <span className="ml-auto badge badge-info">{submissions.length} submission(s)</span>
                </div>

                {submissionsLoading ? (
                  <div className="text-center py-8">
                    <Loader size={32} className="text-blue-600 mx-auto animate-spin mb-4" />
                    <p className="text-gray-600">Loading submissions...</p>
                  </div>
                ) : submissions.length === 0 ? (
                  <div className="text-center py-8">
                    <MessageCircle size={48} className="text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No submissions yet</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {submissions.map((submission) => (
                      <div
                        key={submission.id}
                        className={`border rounded-lg p-4 ${
                          submission.status === 'Approved'
                            ? 'bg-green-50 border-green-200'
                            : submission.status === 'Rejected'
                            ? 'bg-red-50 border-red-200'
                            : 'bg-gray-50 border-gray-200'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-gray-900">{getStringValue(submission.submitter?.name || 'Anonymous')}</h3>
                            <p className="text-sm text-gray-600">{getStringValue(submission.submitter?.email || '')}</p>
                          </div>
                          <span
                            className={`badge ${
                              submission.status === 'Approved'
                                ? 'badge-success'
                                : submission.status === 'Rejected'
                                ? 'badge-danger'
                                : 'badge-warning'
                            }`}
                          >
                            {submission.status}
                          </span>
                        </div>

                        <div className="mb-4">
                          <p className="text-gray-700">{getStringValue(submission.description)}</p>
                        </div>

                        {submission.proof && Array.isArray(submission.proof) && submission.proof.length > 0 && (
                          <div className="bg-blue-50 p-3 rounded mb-4 border border-blue-200">
                            <p className="text-sm text-blue-900 font-semibold mb-2">📎 Proofs Provided:</p>
                            <ul className="space-y-1">
                              {submission.proof.map((proof, idx) => (
                                <li key={idx} className="text-sm text-blue-800">
                                  <a href={proof} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">
                                    {proof}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {submission.feedback && (
                          <div className="bg-white p-3 rounded mb-3 border border-gray-200">
                            <p className="text-sm text-gray-600">
                              <strong>Feedback:</strong> {getStringValue(submission.feedback)}
                            </p>
                            {submission.rating && (
                              <p className="text-sm text-gray-600 mt-1">
                                <strong>Rating:</strong> {getValue(submission.rating)}/5
                              </p>
                            )}
                          </div>
                        )}

                        {submission.status === 'Pending' && (
                          <div className="flex gap-3">
                            <button
                              onClick={() => setReviewingSubmission(submission)}
                              className="flex-1 btn-success flex items-center justify-center gap-2 py-2"
                            >
                              <ThumbsUp size={18} />
                              Approve
                            </button>
                            <button
                              onClick={() => {
                                setReviewingSubmission(submission);
                                setReviewingAction('reject');
                              }}
                              className="flex-1 btn-danger flex items-center justify-center gap-2 py-2"
                            >
                              <ThumbsDown size={18} />
                              Reject
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Review Modal */}
            {reviewingSubmission && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                <div className="card-elevated max-w-md w-full bg-white">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {reviewingAction === 'reject' ? 'Reject' : 'Approve'} Submission
                  </h3>

                  <div className="mb-4">
                    <p className="text-sm text-gray-600">
                      <strong>Submitter:</strong> {getStringValue(reviewingSubmission.submitter?.name || 'Anonymous')}
                    </p>
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Feedback *
                    </label>
                    <textarea
                      value={reviewFeedback}
                      onChange={(e) => setReviewFeedback(e.target.value)}
                      placeholder="Provide feedback to the submitter..."
                      className="input-field resize-none"
                      rows="4"
                    />
                  </div>

                  {reviewingAction !== 'reject' && (
                    <div className="mb-4">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Rating (1-5)
                      </label>
                      <select
                        value={reviewRating}
                        onChange={(e) => setReviewRating(parseInt(e.target.value))}
                        className="input-field"
                      >
                        <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
                        <option value="4">⭐⭐⭐⭐ Good</option>
                        <option value="3">⭐⭐⭐ Average</option>
                        <option value="2">⭐⭐ Fair</option>
                        <option value="1">⭐ Poor</option>
                      </select>
                    </div>
                  )}

                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        setReviewingSubmission(null);
                        setReviewFeedback('');
                        setReviewRating(5);
                        setReviewingAction(null);
                      }}
                      className="flex-1 btn-secondary py-2"
                      disabled={reviewingAction !== null}
                    >
                      Cancel
                    </button>
                    {reviewingAction === 'reject' ? (
                      <button
                        onClick={handleRejectSubmission}
                        className="flex-1 btn-danger py-2 disabled:opacity-50"
                        disabled={reviewingAction !== null}
                      >
                        {reviewingAction === 'rejecting' ? 'Rejecting...' : 'Reject'}
                      </button>
                    ) : (
                      <button
                        onClick={handleApproveSubmission}
                        className="flex-1 btn-success py-2 disabled:opacity-50"
                        disabled={reviewingAction !== null}
                      >
                        {reviewingAction === 'approving' ? 'Approving...' : 'Approve & Award'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default BugDetailPage;
