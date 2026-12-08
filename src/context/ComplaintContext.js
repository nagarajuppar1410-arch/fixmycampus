"use client";

import { createContext, useContext, useEffect, useState } from "react";

const ComplaintContext = createContext();

export function ComplaintProvider({ children }) {
  const [complaints, setComplaints] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("complaints");

    if (saved) {
      setComplaints(JSON.parse(saved));
    }

    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem("complaints", JSON.stringify(complaints));
    }
  }, [complaints, loaded]);

  function addComplaint(data) {
    const newComplaint = {
      ...data,
      id: "FC" + Date.now().toString().slice(-6),
      status: "Pending",
      date: new Date().toLocaleDateString(),
    };

    setComplaints((previous) => [newComplaint, ...previous]);

    return newComplaint.id;
  }

  function updateStatus(id, status) {
    setComplaints((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  }

  return (
    <ComplaintContext.Provider
      value={{ complaints, addComplaint, updateStatus, loaded }}
    >
      {children}
    </ComplaintContext.Provider>
  );
}

export function useComplaints() {
  return useContext(ComplaintContext);
}