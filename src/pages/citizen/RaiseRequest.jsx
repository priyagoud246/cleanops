
import React, { useState } from 'react'
import { api } from '../../services/api'
import './RaiseRequest.css'

const RaiseRequest = () => {
  const descriptionMax = 600;
  const [form, setForm] = useState({
    fullName: '',
    mobileNumber: '',
    ward: '',
    address: '',
    lat: '',
    lng: '',
    wasteType: "household",
    preferredTimeSlot: "",
    description: "",
  })
  const [photos, setPhotos] = useState([])
  const [msg, setMsg] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value
    }))
  }
 

  const handlePhotoChange = async (e) => {
    const files = Array.from(e.target.files);
    setUploading(true);

    try {
      const uploadedUrls = [];

      for (const file of files) {
        const url = await uploadToCloudinary(file);
        uploadedUrls.push(url);
      }

      // store URLs dynamically
      setPhotos(prev => [...prev, ...uploadedUrls]);
    } catch (err) {
      console.error("Image upload failed", err);
    } finally {
      setUploading(false);
    }
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setError("");
    setLoading(true);
    
    const payload = {
      ...form,
      photos, //alreay uploaded URLs
    }
    await api.post("/requests",payload)

    try {
      const fd = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        fd.append(key, value);
      });

      photos.forEach(photo => {
        fd.append("photos", photo);
      });

      const token = localStorage.getItem("token");

      const response = await fetch(
        "https://cleanops-efficient-operations-for-clean.onrender.com/api/requests",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: fd,
        }
      );

      const data = await response.json();
      console.log("API RESPONSE:", data);
      console.log("Ticket ID:", data.ticketId, data.data?.ticketId, data.request?.ticketId);
      setMsg(
        `Request created. Ticket: ${data.ticketId ||
        data.data?.ticketId ||
        data.request?.ticketId
        }`
      );


      setForm({
        fullName: "",
        mobileNumber: "",
        ward: "",
        address: "",
        lat: "",
        lng: "",
        wasteType: "household",
        preferredTimeSlot: "",
        description: "",
      });

      setPhotos([]);
    } catch (err) {
      setError("Failed to raise request. Try again.");
    } finally {
      setLoading(false);
    }
  };

  //upload the image
  const CLOUD_NAME = "YOUR_CLOUD_NAME"
  const UPLOAD_PRESET = "cleanops_preset"
  const uploadToCloudinary = async (file) => {
    const formData = new FormData();
    formData.append("file", file)
    formData.append("upload_present", UPLOAD_PRESET)

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
      {
        method: 'POST',
        body: formData,
      }
    );
    const data = await res.json()
    return data.secure_url; //unique dynamic URL
  }

  return (
    <div className="raise-page">
      <div className="card">
        <h1>Raise Desludging Request</h1>
        <p>Fill all required details to raise your desludging request</p>

        {msg && <p className="success">{msg}</p>}
        {error && <p className="error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            required
            value={form.fullName}
            onChange={handleChange}
            placeholder='e.g. Deepak Giri'
          />

          <label>Mobile Number</label>
          <input
            type="tel"
            name="mobileNumber"
            maxLength="10"
            required
            value={form.mobileNumber}
            onChange={handleChange}
            placeholder='10-digit number'
          />

          <label>Ward</label>
          <input
            type="text"
            name="ward"
            required
            value={form.ward}
            onChange={handleChange}
            placeholder='e.g. 5'
          />

          <label>Waste Type</label>
          <select name="wasteType" value={form.wasteType} onChange={handleChange}>
            <option value="household">Household</option>
            <option value="sewage">Sewage</option>
            <option value="industrial">Industrial</option>
            <option value="other">Other</option>
          </select>

          <label>Preferred Time Slot</label>
          <input
            type="text"
            name="preferredTimeSlot"
            value={form.preferredTimeSlot}
            onChange={handleChange}
            placeholder='e.g. 9:00AM - 12:00 PM'
          />

          <label>Address</label>
          <input
            type="text"
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder='House No, Street, Area'
          />


          <div className="grid">
            <div>
              <label>Latitude</label>
              <input
                type="text"
                name="lat"
                value={form.lat}
                onChange={handleChange}
                placeholder='e.g. 19.0760'
              />
            </div>

            <div>
              <label>Longitude</label>
              <input
                type="text"
                name="lng"
                value={form.lng}
                onChange={handleChange}
                placeholder='e.g. 72.8777'
              />
            </div>
          </div>

          <label>Description</label>
          <textarea
            name="description"
            rows="5"
            maxLength={descriptionMax}
            value={form.description}
            onChange={handleChange}
            placeholder="Briefly describe the issue..."
          ></textarea>
          <p className="count">
            {form.description.length}/{descriptionMax}
          </p>
          <p>Avoid personal information. You can attach images below. </p>

          <label>Photos</label>
          <input type="file" multiple onChange={handlePhotoChange} />

          {uploading && <p>Uploading images...</p>}

          {/* {photos.length > 0 && (
            <div className="preview">
              {photos.map((photo, i) => (
                <img key={i} src={URL.createObjectURL(photo)} />
              ))}
            </div>
          )} */}
          {photos.length > 0 && (
            <div className="preview">
              {photos.map((url, i) => (
                <img key={i} src={url} alt="uploaded" />
              ))}
            </div>
          )}


          <button disabled={loading}>
            {loading ? "Submitting..." : "Raise Request"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RaiseRequest
