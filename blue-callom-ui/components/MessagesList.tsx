"use client";
import { useState } from "react";

const filters = ["Received", "Sent", "Starred", "Unread"];
const sorts = ["Date", "Sender Name", "Subject"];

export default function MessagesList() {
  const [f, setF] = useState("Received");
  const [s, setS] = useState("Date");
  return (
    <section className="glass card">
      <h2 className="card-title">My Messages</h2>
      <div className="toolbar">
        <button className="btn btn-primary" style={{ padding: "9px 18px" }}>+ New</button>
        <div className="group">Filter:
          {filters.map((x) => <button key={x} className={`pill ${f === x ? "active" : ""}`} onClick={() => setF(x)}>{x}</button>)}
        </div>
        <div className="group">Sort:
          {sorts.map((x) => <button key={x} className={`pill ${s === x ? "active" : ""}`} onClick={() => setS(x)}>{x}</button>)}
        </div>
      </div>
      <table className="table">
        <thead><tr><th>From</th><th>Subject</th><th>Date</th><th>Action</th></tr></thead>
        <tbody><tr><td colSpan={4} className="empty">No Records Found</td></tr></tbody>
      </table>
    </section>
  );
}
