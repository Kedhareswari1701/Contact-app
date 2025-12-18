import React, { useState, useEffect } from "react";

const API_BASE = "http://localhost:5000/api/contact";

const getContactsApi = async () => {
  const res = await fetch(API_BASE);
  if (!res.ok) throw new Error("Failed to fetch contacts");
  return await res.json();
};
const sContactApi = async ()=>{
  const errorMsg = await res.text();
  if(!res.ok) {
    
    const errorMsg = await res.text();
    throw new Error(`Failed to save contact: ${errorMsg}`);
  }
};

 

const saveContactApi = async (contact) => {
  let url = API_BASE;
  let method = "POST";
  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(contact),
  });

  if (!res.ok) {
    
    const errorMsg = await res.text();
    throw new Error(`Failed to save contact: ${errorMsg}`);
  }

  return await res.json();
};

const deleteContactApi = async (id) => {
    
    const res = await fetch(`${API_BASE}/${id}`, {
    method: "DELETE",
    });

  if (!res.ok) {
    const errorMsg = await res.text();
    throw new Error(`Failed to delete contact: ${errorMsg}`);
  }

  return await res.json();
};

const App = () => {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({ fname: "", lname: "", phno: "", loc: "" });
  const [editingId, setEditingId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
   
  // useEffect(() => {
  //   const fetchContacts = async () => {
  //     setLoading(true);
  //     try {
  //       const data = await getContactsApi();
  //       const sortedContacts = [...contacts].sort((a, b) => 
  //       a.fname.localeCompare(b.fname));
  //       setContacts(data);
  //     } catch (error) {
  //       console.error("Error fetching contacts:", error);
  //       showMessageBox("Failed to fetch contacts. Please check if the server is running.");
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchContacts();
  // }, [refreshTrigger]);
  useEffect(() => {
    const fetchContacts = async () => {
      setLoading(true);
      try {
         
        const data = await getContactsApi();

       
        const sortedContacts = data.payload.sort((a, b) =>
          a.fname.localeCompare(b.fname)
        );

        
        setContacts(sortedContacts);

      } catch (error) {
        console.error("Error fetching contacts:", error);
        showMessageBox("Failed to fetch contacts. Please check if the server is running.");
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, [refreshTrigger]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const showMessageBox = (message) => {
    setModalMessage(message);
    setShowModal(true);
  };
  
  const closeModal = () => {
    setShowModal(false);
    setModalMessage("");
  };

  const handleSaveContact = async () => {
    if (!form.fname || !form.lname || !form.phno || !form.loc) {
      showMessageBox("Please fill in all fields.");
      return;
    }
    
    
    const phoneRegex = /^[0-9+\-\s()]{10,}$/;
    if (!phoneRegex.test(form.phno)) {
      showMessageBox("Please enter a valid phone number.");
      return;
    }
    
    setLoading(true);
    try {
      await saveContactApi({ ...form, _id: editingId });
      setEditingId(null);
      setForm({ fname: "", lname: "", phno: "", loc: "" });
      showMessageBox("Contact saved successfully!");
      setRefreshTrigger((prev) => prev + 1);
    } catch (error) {
      console.error("Error saving contact:", error);
      showMessageBox("Failed to save contact. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleEditContact = (contact) => {
    setForm({
      fname: contact.fname,
      lname: contact.lname,
      phno: contact.phno,
      loc: contact.loc,
    });
    setEditingId(contact._id);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm({ fname: "", lname: "", phno: "", loc: "" });
  };

  const modalStyles = showModal ? "flex" : "hidden";

  const loadingSpinner = (
    <div className="flex justify-center items-center h-full">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
    </div>
  );

  return (
    <div className="p-4 sm:p-8 bg-gray-100 min-h-screen font-sans flex flex-col items-center">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl p-6 sm:p-10 mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-6 text-center">
          Contact App
        </h1>

        <div className="p-6 bg-gray-50 rounded-xl mb-8 border border-gray-200">
          <h2 className="text-2xl font-bold text-gray-700 mb-4">
            {editingId ? "Edit Contact" : "Add New Contact"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <input
              type="text"
              name="fname"
              placeholder="First Name"
              value={form.fname}
              onChange={handleInputChange}
              className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              name="lname"
              placeholder="Last Name"
              value={form.lname}
              onChange={handleInputChange}
              className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              name="phno"
              placeholder="Phone Number"
              value={form.phno}
              onChange={handleInputChange}
              className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          
          </div>
          <div className="flex gap-4 mt-4 justify-end">
            <button
              onClick={handleSaveContact}
              className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-colors"
              disabled={loading}
            >
              {loading ? "Processing..." : (editingId ? "Update" : "Add Contact")}
            </button>
            {editingId && (
              <button
                onClick={handleCancelEdit}
                className="px-6 py-3 bg-gray-400 text-gray-800 font-semibold rounded-lg shadow-md hover:bg-gray-500 transition-colors"
                disabled={loading}
              >
                Cancel
              </button>
            )}
          </div>
        </div>

        <div className="p-6 bg-gray-50 rounded-xl border border-gray-200">
          <h2 className="text-2xl font-bold text-gray-700 mb-4">
            Your Contacts ({contacts.length})
          </h2>
          {loading ? (
            loadingSpinner
          ) : contacts.length > 0 ? (
            <div className="space-y-4">
              {contacts.map((contact) => (
                <div
                  key={contact._id}
                  className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex flex-col sm:flex-row items-start sm:items-center justify-between hover:scale-[1.01] transition-transform"
                >
                  <div className="mb-2 sm:mb-0">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {contact.fname} {contact.lname}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Phone: {contact.phno}
                    </p>
                    <p className="text-gray-600 text-sm">
                      Location: {contact.loc}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditContact(contact)}
                      className="p-2 rounded-full bg-yellow-400 text-white hover:bg-yellow-500 transition-colors"
                      disabled={loading}
                    >
                      ✏
                    </button>
                    <button
                      onClick={() => handleDeleteContact(contact._id)}
                      className="p-2 rounded-full bg-red-500 text-white hover:bg-red-600 transition-colors"
                      disabled={loading}
                    >
                      🗑
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">
              No contacts yet. Add one above!
            </p>
          )}
        </div>
      </div>

      <div
        className={`fixed inset-0 bg-gray-600 bg-opacity-50 ${modalStyles} justify-center items-center z-50`}
      >
        <div className="bg-white p-6 rounded-lg shadow-xl text-center max-w-sm w-full">
          <p className="text-gray-800 mb-4">{modalMessage}</p>
          <button
            onClick={closeModal}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;