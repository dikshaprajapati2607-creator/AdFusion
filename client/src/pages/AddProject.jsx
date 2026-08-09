import axios from 'axios';
import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useNavigate } from 'react-router-dom';

const AddPost = () => {
    // ─── State ────────────────────────────────────────────────────────────
    const [data, setData] = useState({
        title: '',
        category: '',
        subcategory: '',
        budget: '',
        city: '',
        proposalStartDate: '',
        proposalEndDate: '',
        description: '',
    });
    const [image, setImage] = useState(null);
    const [categories, setCategories] = useState([]);
    const [allSubcategories, setAllSubcategories] = useState([]);
    const [filteredSubs, setFilteredSubs] = useState([]);
    const [cities, setCities] = useState([]);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const uid = localStorage.getItem('uid');
    const navigate = useNavigate();

    // ─── Fetch categories, subcategories & cities from admin API (port 4000) ──
    useEffect(() => {
        axios.get('http://localhost:4000/category')
            .then(res => setCategories(res.data))
            .catch(err => console.log('Category fetch error:', err));

        axios.get('http://localhost:4000/subcategory')
            .then(res => {
                // Each subcategory has: { _id, cname, category: { _id, cname } }
                setAllSubcategories(res.data);
                // Don't pre-populate filteredSubs — wait for category selection
                setFilteredSubs([]);
            })
            .catch(err => console.log('Subcategory fetch error:', err));

        axios.get('http://localhost:4000/city')
            .then(res => setCities(res.data))
            .catch(err => console.log('City fetch error:', err));
    }, []);

    // ─── Handle field change ──────────────────────────────────────────────
    const handleChange = (e) => {
        const { name, value } = e.target;
        setData(prev => ({ ...prev, [name]: value }));

        // Filter subcategories when category changes
        if (name === 'category') {
            // sub.category is a populated object { _id, cname }
            // we compare sub.category._id as string against the selected cat _id
            const subs = allSubcategories.filter(
                sub => sub.category && sub.category._id.toString() === value
            );
            setFilteredSubs(subs);
            // Reset subcategory selection
            setData(prev => ({ ...prev, category: value, subcategory: '' }));
        }

        // Clear error on change
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    };

    // ─── Validation ───────────────────────────────────────────────────────
    const validate = () => {
        const newErrors = {};
        const today = new Date(); today.setHours(0, 0, 0, 0);

        if (!data.title.trim()) newErrors.title = 'Project title is required';
        else if (data.title.trim().length < 5) newErrors.title = 'Title must be at least 5 characters';

        if (!data.category) newErrors.category = 'Please select a category';
        if (!data.subcategory) newErrors.subcategory = 'Please select a sub category';

        if (!data.budget) newErrors.budget = 'Budget is required';
        else if (Number(data.budget) <= 0) newErrors.budget = 'Budget must be greater than 0';

        if (!data.city) newErrors.city = 'Please select a city';

        if (!data.proposalStartDate) newErrors.proposalStartDate = 'Start date is required';
        else if (new Date(data.proposalStartDate) < today) newErrors.proposalStartDate = 'Start date cannot be in the past';

        if (!data.proposalEndDate) newErrors.proposalEndDate = 'End date is required';
        else if (data.proposalStartDate && new Date(data.proposalEndDate) <= new Date(data.proposalStartDate))
            newErrors.proposalEndDate = 'End date must be after start date';

        if (!data.description.trim()) newErrors.description = 'Description is required';
        else if (data.description.trim().length < 20) newErrors.description = 'Description must be at least 20 characters';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // ─── Submit ───────────────────────────────────────────────────────────
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        // Build FormData — multer requires multipart/form-data for file upload
        const formData = new FormData();
        formData.append('clientId', uid);
        // Send category cname (name), not _id — stored as string in DB
        const selectedCat = categories.find(c => c._id === data.category);
        formData.append('category', selectedCat ? selectedCat.cname : data.category);
        formData.append('subcategory', data.subcategory);
        formData.append('title', data.title);
        formData.append('budget', data.budget);
        formData.append('city', data.city);
        formData.append('proposalStartDate', data.proposalStartDate);
        formData.append('proposalEndDate', data.proposalEndDate);
        formData.append('description', data.description);
        if (image) formData.append('image', image);

        setLoading(true);
        try {
            const response = await axios.post('http://localhost:3000/addProject', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            if (response.data.status === 200) {
                alert('Project Added Successfully ✅');
                navigate('/my-projects');
            } else {
                alert('Failed to add project. Please try again.');
            }
        } catch (err) {
            console.error('Submit error:', err);
            alert('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // ─── Helpers ──────────────────────────────────────────────────────────
    const selectStyle = {
        colorScheme: 'dark',
        backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23808080' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")",
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'right 12px center',
        paddingRight: 36,
        appearance: 'none',
        WebkitAppearance: 'none',
    };

    const inputCls = (field) => `rf-input${errors[field] ? ' rf-input-err' : ''}`;

    const benefits = [
        { icon: '🎯', title: 'Find Skilled Marketing Experts', desc: 'Connect with expert digital marketers who can help grow your brand.' },
        { icon: '📝', title: 'Post Your Requirements Easily', desc: 'Describe your needs and receive proposals from top professionals.' },
        { icon: '📊', title: 'Targeted Marketing Solutions', desc: 'From social media to SEO — find the right solution for your business.' },
        { icon: '🚀', title: 'Grow Your Business Faster', desc: 'Work with experts who can boost your brand visibility and growth.' },
    ];

    return (
        <>
            <style>{`
                .rf-input {
                    width: 100%; background: var(--surface-2); border: 1px solid var(--border);
                    border-radius: var(--radius-md); color: var(--text-primary); font-size: 14px;
                    padding: 11px 14px;
                    transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
                    outline: none; box-sizing: border-box;
                }
                .rf-input::placeholder { color: var(--text-muted); }
                .rf-input:focus { border-color: rgba(255,255,255,0.3); box-shadow: 0 0 0 3px rgba(255,255,255,0.05); }
                .rf-input-err { border-color: rgba(248,113,113,0.5) !important; }
                .rf-label { font-size: 13px; font-weight: 500; color: var(--text-secondary); display: block; margin-bottom: 6px; }
                .rf-err { font-size: 12px; color: var(--danger); margin-top: 4px; animation: slideDown 0.18s ease; }
                .rf-field { display: flex; flex-direction: column; }
                .spinner { width: 16px; height: 16px; border: 2px solid rgba(20,20,20,0.3); border-top-color: #141414; border-radius: 50%; animation: spin 0.7s linear infinite; }
                @media(max-width:900px) { .add-layout { grid-template-columns: 1fr !important; } }
                .img-drop { background: var(--surface-2); border: 2px dashed var(--border); border-radius: var(--radius-md); padding: 20px; text-align: center; cursor: pointer; transition: border-color var(--transition-fast); }
                .img-drop:hover { border-color: var(--border-light); }
                .img-drop.has-file { border-color: rgba(74,222,128,0.4); background: rgba(74,222,128,0.05); }
            `}</style>

            <Navbar />
            <div className="page-wrapper">
                {/* Header */}
                <div style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)', padding: '80px 0 36px' }}>
                    <div className="container">
                        <p className="section-label">Client Dashboard</p>
                        <h1 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 800, letterSpacing: '-0.03em' }}>Post a New Project</h1>
                        <p style={{ color: 'var(--text-muted)', fontSize: 14, marginTop: 6 }}>Fill in the details to attract the right marketers</p>
                    </div>
                </div>

                <section className="section">
                    <div className="container">
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 32 }} className="add-layout">

                            {/* ── Form Card ── */}
                            <div style={{ background: 'var(--surface-1)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: 32 }}>
                                <form autoComplete="off" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }} noValidate>

                                    {/* Title */}
                                    <div className="rf-field">
                                        <label className="rf-label">Project Title <span style={{ color: 'var(--danger)' }}>*</span></label>
                                        <input
                                            type="text" name="title" value={data.title}
                                            placeholder="e.g., Instagram Marketing Campaign"
                                            className={inputCls('title')} onChange={handleChange}
                                        />
                                        {errors.title && <span className="rf-err">{errors.title}</span>}
                                    </div>

                                    {/* Category + Subcategory */}
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                                        <div className="rf-field">
                                            <label className="rf-label">Category <span style={{ color: 'var(--danger)' }}>*</span></label>
                                            <select
                                                name="category" value={data.category}
                                                className={inputCls('category')}
                                                onChange={handleChange}
                                                style={selectStyle}
                                            >
                                                <option value="">Select Category</option>
                                                {categories.map(cat => (
                                                    <option key={cat._id} value={cat._id}>{cat.cname}</option>
                                                ))}
                                            </select>
                                            {errors.category && <span className="rf-err">{errors.category}</span>}
                                        </div>

                                        <div className="rf-field">
                                            <label className="rf-label">Sub Category <span style={{ color: 'var(--danger)' }}>*</span></label>
                                            <select
                                                name="subcategory" value={data.subcategory}
                                                className={inputCls('subcategory')}
                                                onChange={handleChange}
                                                style={selectStyle}
                                                disabled={!data.category}
                                            >
                                                <option value="">
                                                    {!data.category ? 'Select category first' : filteredSubs.length === 0 ? 'No sub categories' : 'Select Sub Category'}
                                                </option>
                                                {filteredSubs.map(sub => (
                                                    <option key={sub._id} value={sub.cname}>{sub.cname}</option>
                                                ))}
                                            </select>
                                            {errors.subcategory && <span className="rf-err">{errors.subcategory}</span>}
                                        </div>
                                    </div>

                                    {/* Budget + City */}
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                                        <div className="rf-field">
                                            <label className="rf-label">Budget (₹) <span style={{ color: 'var(--danger)' }}>*</span></label>
                                            <input
                                                type="number" name="budget" value={data.budget} min="1"
                                                placeholder="e.g., 50000"
                                                className={inputCls('budget')} onChange={handleChange}
                                            />
                                            {errors.budget && <span className="rf-err">{errors.budget}</span>}
                                        </div>

                                        <div className="rf-field">
                                            <label className="rf-label">City <span style={{ color: 'var(--danger)' }}>*</span></label>
                                            <select name="city" value={data.city} className={inputCls('city')} onChange={handleChange} style={selectStyle}>
                                                <option value="">Select City</option>
                                                {cities.map(c => (
                                                    <option key={c._id} value={c.cityname}>{c.cityname}</option>
                                                ))}
                                            </select>
                                            {errors.city && <span className="rf-err">{errors.city}</span>}
                                        </div>
                                    </div>

                                    {/* Proposal Dates */}
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                                        <div className="rf-field">
                                            <label className="rf-label">Proposal Start Date <span style={{ color: 'var(--danger)' }}>*</span></label>
                                            <input
                                                type="date" name="proposalStartDate" value={data.proposalStartDate}
                                                className={inputCls('proposalStartDate')} onChange={handleChange}
                                                style={{ colorScheme: 'dark' }}
                                                min={new Date().toISOString().split('T')[0]}
                                            />
                                            {errors.proposalStartDate && <span className="rf-err">{errors.proposalStartDate}</span>}
                                        </div>

                                        <div className="rf-field">
                                            <label className="rf-label">Proposal End Date <span style={{ color: 'var(--danger)' }}>*</span></label>
                                            <input
                                                type="date" name="proposalEndDate" value={data.proposalEndDate}
                                                className={inputCls('proposalEndDate')} onChange={handleChange}
                                                style={{ colorScheme: 'dark' }}
                                                min={data.proposalStartDate || new Date().toISOString().split('T')[0]}
                                            />
                                            {errors.proposalEndDate && <span className="rf-err">{errors.proposalEndDate}</span>}
                                        </div>
                                    </div>

                                    {/* Description */}
                                    <div className="rf-field">
                                        <label className="rf-label">
                                            Project Description <span style={{ color: 'var(--danger)' }}>*</span>
                                            <span style={{ fontWeight: 400, color: 'var(--text-muted)', marginLeft: 8 }}>
                                                ({data.description.length} / min 20 chars)
                                            </span>
                                        </label>
                                        <textarea
                                            name="description" value={data.description}
                                            placeholder="Describe the marketing project you need help with — goals, target audience, deliverables..."
                                            className={inputCls('description')} rows="5"
                                            onChange={handleChange}
                                            style={{ resize: 'vertical' }}
                                        />
                                        {errors.description && <span className="rf-err">{errors.description}</span>}
                                    </div>

                                    {/* Image upload */}
                                    <div className="rf-field">
                                        <label className="rf-label">Project Image <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(optional)</span></label>
                                        <div className={`img-drop ${image ? 'has-file' : ''}`} onClick={() => document.getElementById('imgUpload').click()}>
                                            <input
                                                type="file" id="imgUpload" hidden accept="image/*"
                                                onChange={e => setImage(e.target.files[0])}
                                            />
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ margin: '0 auto 8px', display: 'block', color: image ? 'var(--success)' : 'var(--text-muted)' }}>
                                                <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" />
                                            </svg>
                                            <span style={{ fontSize: 13, color: image ? 'var(--success)' : 'var(--text-muted)' }}>
                                                {image ? `✓ ${image.name}` : 'Click to upload project image'}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Submit */}
                                    <button
                                        type="submit"
                                        className="btn btn-primary btn-full"
                                        disabled={loading}
                                        style={{ padding: 14, fontSize: 15, fontWeight: 700, marginTop: 4 }}
                                    >
                                        {loading ? <><span className="spinner" /> Posting...</> : 'Post Project'}
                                    </button>
                                </form>
                            </div>

                            {/* ── Benefits Sidebar ── */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                                <div style={{ background: 'var(--surface-1)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: 24 }}>
                                    <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 20 }}>Why post on AdFusion?</h3>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                                        {benefits.map(b => (
                                            <div key={b.title} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                                                <span style={{ fontSize: 22, flexShrink: 0 }}>{b.icon}</span>
                                                <div>
                                                    <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{b.title}</div>
                                                    <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6 }}>{b.desc}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div style={{ background: 'var(--surface-1)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: 20 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <div><div style={{ fontSize: 24, fontWeight: 800 }}>500+</div><div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Projects Posted</div></div>
                                        <div><div style={{ fontSize: 24, fontWeight: 800 }}>39M+</div><div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Happy Clients</div></div>
                                        <div><div style={{ fontSize: 24, fontWeight: 800 }}>4.9★</div><div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Avg. Rating</div></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
            <Footer />
        </>
    );
};

export default AddPost;