import React, { useState } from 'react'
import { api } from '../../services/api';


const CommunityCreate = () => {
  const descriptionMax = 800;
  const [formData, setFormData] = useState({
    title: "",
    description:"",
    ward:"",
    address:"",
    lat:"",
    lng:"",
    wasteType:"",
    targetDate:""
  })
  const [photos, setPhotos] = useState([])
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  const handleChange = (e) => {
     const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  }
  const handlePhotoChange = (e) =>{
    const files = Array.from(e.target.files)
    setPhotos(files)
  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("")
    setError("")
    try{
      const fd = new FormData()
      Object.entries(formData).forEach(([key,value]) =>{
        fd.append(key,value)
      })
      photos.forEach((photo) =>{
        fd.append("photos",photo)
      })
      const response = await api.post("/community",fd)
      setMessage(`Project created: ${response.data?.data?.title}`);
      setFormData({
         title: "",
        description: "",
        ward: "",
        address: "",
        lat: "",
        lng: "",
        wasteType: "",
        targetDate: ""
      })
      setPhotos([])
    }catch(err){
      setError(err.response?.data?.message || "Failed to create project")
    }
  }

  return (
    <div className="create-page">
      <div className="card">
        <h1>Create Community Project</h1>
        {message && <p className='success'>{message}</p>}
        {error && <p className='error'>{error}</p>}
        <form onSubmit={handleSubmit}>
          {/* title */}
          <label>Title</label>
          <input type='text' name='title' required value={formData.title} onChange={handleChange} placeholder="Project title" />

          {/* description */}
          <label>Description</label>
          <textarea
            name="description"
            required
            rows="5"
            value={formData.description}
            onChange={handleChange}
            maxLength={descriptionMax}
            placeholder="Explain the issue or project details"
          ></textarea>
          <p className="count">
            {formData.description.length}/{descriptionMax}
          </p>
          {/* Two-column grid */}
          <div className="grid">
            <div>
              <label>Ward</label>
              <input
                type="text"
                name="ward"
                required
                value={formData.ward}
                onChange={handleChange}
                placeholder="Ward number"
              />
            </div>
            <div>
              <label>Waste Type</label>
              <select
                name="wasteType"
                value={formData.wasteType}
                onChange={handleChange}
              >
                <option value="">Select type</option>
                <option value="sewage">Sewage</option>
                <option value="household">Household</option>
                <option value="industrial">Industrial</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label>Address</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Optional"
              />
            </div>
            <div>
              <label>Target Date</label>
              <input
                type="date"
                name="targetDate"
                value={formData.targetDate}
                onChange={handleChange}
              />
            </div>
            <div>
              <label>Latitude</label>
              <input
                type="text"
                name="lat"
                value={formData.lat}
                onChange={handleChange}
                placeholder="Optional"
              />
            </div>
             <div>
              <label>Longitude</label>
              <input
                type="text"
                name="lng"
                value={formData.lng}
                onChange={handleChange}
                placeholder="Optional"
              />
            </div>
          </div>

          {/* photos */}
          <label>Upload Photos</label>
          <input type="file" multiple onChange={handlePhotoChange} />

          {/* preview */}
          {photos.length > 0 && (
            <div className="preview">
              {photos.map((p,i)=>(
                <img
                key={i} src={URL.createObjectURL(p)} alt="preview" />
              ))}
            </div>
          )}
          {/* submit */}
          <button type='submit'>Create Project</button>
        </form>
      </div>
    </div>
  )
}

export default CommunityCreate