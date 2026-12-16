import React, { useEffect, useState } from "react";
import AdminNavbar from "./Navbar";

const ViewPhones = () => {
  const [phones, setPhones] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    brand: "",
    price: "",
    specs: "",
    image: "",
    tip: ""
  });

  const loadPhones = async () => {
    const res = await fetch("https://phoneguru-backend-65ab.onrender.com/api/phones");
    const data = await res.json();
    setPhones(data);
  };

  const handleDelete = async (id) => {
    if (window.confirm("❌ Are you sure you want to delete this phone?")) {
      await fetch(`https://phoneguru-backend-65ab.onrender.com/api/phones/${id}`, { method: "DELETE" });
      loadPhones();
    }
  };

  // Start editing
  const handleEdit = (phone) => {
    setEditId(phone._id);
    setEditForm({
      name: phone.name || "",
      brand: phone.brand || "",
      price: phone.price || "",
      specs: phone.specs || "",
      image: phone.image || "",
      tip: phone.tip || ""
    });
  };

  // Cancel editing
  const handleCancel = () => {
    setEditId(null);
    setEditForm({
      name: "",
      brand: "",
      price: "",
      specs: "",
      image: "",
      tip: ""
    });
  };

  // Save edited phone
  const handleSave = async (id) => {
    await fetch(`https://phoneguru-backend-65ab.onrender.com/api/phones/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editForm)
    });
    setEditId(null);
    setEditForm({
      name: "",
      brand: "",
      price: "",
      specs: "",
      image: "",
      tip: ""
    });
    loadPhones();
  };

  useEffect(() => { loadPhones(); }, []);

  return (
    <div style={{ fontFamily: "Arial, sans-serif", background: "#f5f7fa", minHeight: "100vh" }}>
      <AdminNavbar />

      <div style={{
        maxWidth: "1100px",
        margin: "40px auto",
        padding: "25px",
        background: "#fff",
        borderRadius: "15px",
        boxShadow: "0 6px 18px rgba(0,0,0,0.1)"
      }}>
        <h2 style={{ textAlign: "center", marginBottom: "30px", color: "#333", fontSize: "28px" }}>
          📱 View Phones
        </h2>

        <div style={{ overflowX: "auto", width: "100%", display: "block" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ backgroundColor: "#4CAF50", color: "#fff", textTransform: "uppercase" }}>
                <th style={{ padding: "14px", border: "1px solid #ddd" }}>Name</th>
                <th style={{ padding: "14px", border: "1px solid #ddd" }}>Brand</th>
                <th style={{ padding: "14px", border: "1px solid #ddd" }}>Price</th>
                <th style={{ padding: "14px", border: "1px solid #ddd", minWidth: "260px" }}>Specs</th>
                <th style={{ padding: "14px", border: "1px solid #ddd", width: "140px" }}>Image</th>
                <th style={{ padding: "14px", border: "1px solid #ddd", minWidth: "160px" }}>Tip</th>
                <th style={{ padding: "14px", border: "1px solid #ddd", width: "160px" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {phones.map((p, idx) => (
                <tr
                  key={p._id}
                  style={{
                    textAlign: "center",
                    backgroundColor: idx % 2 === 0 ? "#f9f9f9" : "#fff",
                    transition: "background-color 0.3s"
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#e6f7ff"}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = idx % 2 === 0 ? "#f9f9f9" : "#fff"}
                >
                  {editId === p._id ? (
                    <>
                      <td style={{ padding: "12px" }}>
                        <input
                          name="name"
                          value={editForm.name}
                          onChange={e => setEditForm({ ...editForm, name: e.target.value })}
                          style={{ width: "90%" }}
                        />
                      </td>
                      <td style={{ padding: "12px" }}>
                        <input
                          name="brand"
                          value={editForm.brand}
                          onChange={e => setEditForm({ ...editForm, brand: e.target.value })}
                          style={{ width: "90%" }}
                        />
                      </td>
                      <td style={{ padding: "12px" }}>
                        <input
                          name="price"
                          type="number"
                          value={editForm.price}
                          onChange={e => setEditForm({ ...editForm, price: e.target.value })}
                          style={{ width: "90%" }}
                        />
                      </td>
                      <td style={{ padding: "12px" }}>
                        <input
                          name="specs"
                          value={editForm.specs}
                          onChange={e => setEditForm({ ...editForm, specs: e.target.value })}
                          style={{ width: "90%" }}
                        />
                      </td>
                      <td style={{ padding: "12px" }}>
                        <input
                          name="image"
                          value={editForm.image}
                          onChange={e => setEditForm({ ...editForm, image: e.target.value })}
                          style={{ width: "90%" }}
                        />
                      </td>
                      <td style={{ padding: "12px" }}>
                        <input
                          name="tip"
                          value={editForm.tip}
                          onChange={e => setEditForm({ ...editForm, tip: e.target.value })}
                          style={{ width: "90%" }}
                        />
                      </td>

                      <td style={{ padding: "12px", display: "flex", justifyContent: "center", gap: "10px" }}>
                        <button
                          onClick={() => handleSave(p._id)}
                          style={{
                            padding: "6px 14px",
                            borderRadius: "6px",
                            border: "none",
                            background: "#4CAF50",
                            color: "#fff",
                            cursor: "pointer"
                          }}
                        >
                          Save
                        </button>
                        <button
                          onClick={handleCancel}
                          style={{
                            padding: "6px 14px",
                            borderRadius: "6px",
                            border: "none",
                            background: "#757575",
                            color: "#fff",
                            cursor: "pointer"
                          }}
                        >
                          Cancel
                        </button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td style={{ padding: "12px", verticalAlign: "top" }}>{p.name}</td>
                      <td style={{ padding: "12px", verticalAlign: "top" }}>{p.brand}</td>
                      <td style={{ padding: "12px", verticalAlign: "top" }}>₹{p.price}</td>

                      <td style={{ padding: "12px", verticalAlign: "top", maxWidth: "320px", whiteSpace: "normal", wordBreak: "break-word", textAlign: "left" }}>
                        {p.specs}
                      </td>

                      {/* image URL as clickable, truncated link (no photo) */}
                      <td style={{ padding: "12px", verticalAlign: "middle", width: "140px" }}>
                        {p.image ? (
                          <a
                            href={p.image}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={p.image}
                            style={{
                              display: "inline-block",
                              maxWidth: "120px",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                              color: "#1565c0",
                              textDecoration: "underline"
                            }}
                          >
                            {p.image}
                          </a>
                        ) : (
                          <div style={{ width: "120px", height: "24px", display: "flex", alignItems: "center", justifyContent: "center", color: "#777", border: "1px dashed #ddd", borderRadius: "6px" }}>
                            No image
                          </div>
                        )}
                      </td>

                      <td style={{ padding: "12px", verticalAlign: "top", maxWidth: "240px", whiteSpace: "normal", wordBreak: "break-word", color: "#444", textAlign: "left" }}>
                        {p.tip ? p.tip : "-"}
                      </td>

                      <td style={{ padding: "12px", display: "flex", justifyContent: "center", gap: "10px", alignItems: "center" }}>
                        <button
                          style={{
                            padding: "6px 14px",
                            borderRadius: "6px",
                            border: "none",
                            background: "#2196F3",
                            color: "#fff",
                            cursor: "pointer",
                            transition: "transform 0.2s"
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                          onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
                          onClick={() => handleEdit(p)}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(p._id)}
                          style={{
                            padding: "6px 14px",
                            borderRadius: "6px",
                            border: "none",
                            background: "#f44336",
                            color: "#fff",
                            cursor: "pointer",
                            transition: "transform 0.2s"
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                          onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
                        >
                          Delete
                        </button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {phones.length === 0 && <p style={{ textAlign: "center", marginTop: "20px", color: "#777" }}>No phones found.</p>}
      </div>
    </div>
  );
};

export default ViewPhones;
