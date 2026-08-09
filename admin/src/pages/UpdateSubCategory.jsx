import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const UpdateSubCategory = () => {
  const [updData, setUpdData]   = useState({ cname: '' });
  const [categories, setCategories] = useState([]);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:4000/subcatDetails/${id}`)
      .then(res => { if (res.status === 200) setUpdData(res.data); })
      .catch(err => console.log(err));
    axios.get('http://localhost:4000/getCategory')
      .then(res => setCategories(Array.isArray(res.data) ? res.data : []))
      .catch(err => console.log(err));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUpdData({ ...updData, [name]: value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(`http://localhost:4000/updateSubCategory/${id}`, updData);
      if (res.status === 200) {
        alert('Sub Category updated successfully');
        navigate('/subcategory');
      } else {
        alert('Failed to update sub category');
      }
    } catch (err) {
      console.log(err);
      alert('Failed to update sub category');
    }
  };

  return (
    <div className="admin-layout">
      <Sidebar />
      <div className="main-wrapper">
        <Navbar />
        <main className="page-content">

          <div className="page-header">
            <div>
              <h1 className="page-title">Update Sub Category</h1>
              <p className="page-subtitle">Edit sub-category details</p>
            </div>
            <Link to="/subcategory" className="btn-secondary-custom">← Back to Sub Categories</Link>
          </div>

          <div style={{ maxWidth: '480px' }}>
            <div className="card">
              <div className="card-header">
                <span className="card-title">Edit Sub Category</span>
                <span className="id-chip">{id?.slice(-8)}</span>
              </div>
              <div className="card-body">
                <form onSubmit={handleUpdate} className="form-grid">
                  <div className="form-group">
                    <label className="form-label">
                      Sub Category Name <span className="required">*</span>
                    </label>
                    <input
                      className="form-control"
                      type="text"
                      name="cname"
                      value={updData.cname || ''}
                      placeholder="Sub category name"
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Parent Category</label>
                    <select
                      className="form-control"
                      name="category"
                      value={updData.category?._id || updData.category || ''}
                      onChange={handleChange}
                    >
                      <option value="">— Choose a category —</option>
                      {categories.map(cat => (
                        <option key={cat._id} value={cat._id}>{cat.cname}</option>
                      ))}
                    </select>
                  </div>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button className="btn-primary-custom" type="submit" style={{ flex: 1 }}>
                      ✓ Save Changes
                    </button>
                    <Link to="/subcategory" className="btn-secondary-custom" style={{ flex: 1, justifyContent: 'center' }}>
                      Cancel
                    </Link>
                  </div>
                </form>
              </div>
            </div>
          </div>

        </main>
        <Footer />
      </div>
    </div>
  );
};

export default UpdateSubCategory;
