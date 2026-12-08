import { useRef, useState, forwardRef } from "react";

const CustomInput = forwardRef((props, ref) => <input ref={ref} {...props} />);
CustomInput.displayName = "CustomInput";

function ContactForm() {
  const nameRef = useRef(null);
  const [form, setForm] = useState({
    name: "",
    type: "Feedback",
    message: "",
    rating: "5",
    reply: false,
  });
  const [entries, setEntries] = useState([]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${form.name}! Your ${form.type.toLowerCase()} was posted.`);
    setEntries((prev) => [{ ...form, id: Date.now() }, ...prev]);
    setForm((prev) => ({ ...prev, name: "", message: "" }));
    nameRef.current.focus();
  };

  return (
    <section id="guestbook" className="section">
      <div className="container">
        <span className="label">Chapter III</span>
        <h2 className="section-title">Guestbook</h2>
        <p className="section-sub">
          Leave a trace. Entries are not saved, so they disappear on refresh.
        </p>

        <form className="form card" onSubmit={handleSubmit}>
          <label htmlFor="name">Your name</label>
          <CustomInput
            id="name"
            ref={nameRef}
            type="text"
            name="name"
            placeholder="Enter your name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="type">Type of message</label>
          <select id="type" name="type" value={form.type} onChange={handleChange}>
            <option value="Feedback">Feedback</option>
            <option value="Question">Question</option>
            <option value="Greeting">Greeting</option>
          </select>

          <div className="options">
            <span>Rating:</span>
            {["1", "2", "3", "4", "5"].map((n) => (
              <label key={n}>
                <input
                  type="radio"
                  name="rating"
                  value={n}
                  checked={form.rating === n}
                  onChange={handleChange}
                />{" "}
                {n}
              </label>
            ))}
          </div>

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="4"
            placeholder="Write your message here..."
            value={form.message}
            onChange={handleChange}
            required
          />

          <label>
            <input
              type="checkbox"
              name="reply"
              checked={form.reply}
              onChange={handleChange}
            />{" "}
            I'd like a reply
          </label>

          <button type="submit" className="btn">Post Comment</button>
        </form>

        <div className="stack" style={{ marginTop: "2rem" }}>
          {entries.length === 0 && (
            <p className="empty">No traces yet. Be the first.</p>
          )}
          {entries.map((entry) => (
            <div key={entry.id} className="entry">
              <strong>{entry.name}</strong>{" "}
              <small>
                {entry.type} | Rating {entry.rating}/5
                {entry.reply ? " | wants a reply" : ""}
              </small>
              <p>{entry.message}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ContactForm;
