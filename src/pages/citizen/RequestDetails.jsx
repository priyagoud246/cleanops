import React, { useState, useEffect, useMemo } from "react";
import { useParams } from "react-router-dom";
import { api } from "../../services/api";


const RequestDetails = () => {
  const BACKEND_URL = "https://cleanops-efficient-operations-for-clean.onrender.com";

  const { id } = useParams();

  const [reqItem, setReqItem] = useState(null);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  // load request details
  const load = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/requests/${id}`);
      setReqItem(res?.data ?? res);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [id]);

  // feedback submission
  const giveFeedback = async () => {
    try {
      setLoading(true);
      setMsg("");

      await api.post(`/requests/${id}/feedback`, {
        rating,
        comment
      });

      setMsg("Feedback submitted");
      setComment("");
      setRating(0);
    } catch (err) {
      setMsg("Failed to submit feedback");
    } finally {
      setLoading(false);
    }
  };

  // dynamic class by status
  const statusClass = useMemo(() => {
    if (!reqItem?.status) return "";
    return reqItem.status.toLowerCase().replace(" ", "-");
  }, [reqItem?.status]);

  if (loading) return <div>Loading...</div>;
  if (!reqItem) return <div>Request not found</div>;


  return (
    <div className="request-details">
      <h2>Ticket #{reqItem.ticketId}</h2>

      <div className="chips">
        <span className={`chip status ${statusClass}`}>{reqItem.status}</span>
        <span className="chip">Ward {reqItem.ward}</span>
        <span className="chip">{reqItem.wasteType}</span>
      </div>

      <div className="meta">
        <p>Created: {reqItem.createdAt}</p>
        <p>Updated: {reqItem.updatedAt}</p>
      </div>

      {/* citizen info */}
      <section>
        <h3>Citizen Details</h3>
        <p><strong>Name:</strong> {reqItem.fullName}</p>
        <p><strong>Phone:</strong> {reqItem.mobileNumber}</p>
        <p><strong>Address:</strong> {reqItem.address}</p>
        <p><strong>Coordinates:</strong> {reqItem.lat}, {reqItem.lng}</p>
        <p><strong>Preferred Slot:</strong> {reqItem.preferredTimeSlot}</p>
      </section>

      {/* operator */}
      <section>
        <h3>Operator</h3>
        {reqItem.operator ? (
          <>
            <p><strong>Name:</strong> {reqItem.operator.fullName}</p>
            <p><strong>Phone:</strong> {reqItem.operator.mobile}</p>
          </>
        ) : (
          <p>Not assigned yet</p>
        )}
      </section>

      {/* description */}
      <section>
        <h3>Description</h3>
        <p>{reqItem.description}</p>
      </section>

      {/* photos */}
      <section>
        <h3>Photos</h3>
        {reqItem.photos?.length ? (
          <div className="photos">
            {reqItem.photos.map((url, i) => (
              <a key={i} href={`${BACKEND_URL}${url}`} target="_blank" rel="noreferrer">
                <img
                  src={`${BACKEND_URL}${url}`}
                  alt="req"
                />

              </a>
            ))}
          </div>
        ) : (
          <p>No photos</p>
        )}
      </section>

      {/* updates */}
      <section>
        <h3>Updates</h3>
        {reqItem.updates?.length ? (
          <ul>
            {reqItem.updates.map((u, i) => (
              <li key={i}>{u.note}</li>
            ))}
          </ul>
        ) : (
          <p>No updates yet</p>
        )}
      </section>

      {/* feedback only when Completed */}
      {reqItem.status === "Completed" && (
        <section className="feedback">
          <h3>Feedback</h3>

          {msg && <div className="msg">{msg}</div>}

          <div className="rating">
            {[1, 2, 3, 4, 5].map(r => (
              <span
                key={r}
                className={rating >= r ? "star active" : "star"}
                onClick={() => setRating(r)}
              >
                ★
              </span>
            ))}
          </div>

          <textarea
            placeholder="Write your feedback"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />

          <button
            disabled={loading}
            onClick={giveFeedback}
          >
            {loading ? "Submitting..." : "Submit Feedback"}
          </button>
        </section>
      )}
    </div>
  );
};

export default RequestDetails;