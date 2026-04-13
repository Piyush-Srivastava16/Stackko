export default function Contact() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Contact Page</h1>

      <form>
        <input placeholder="Name" />
        <br /><br />
        <input placeholder="Email" />
        <br /><br />
        <textarea placeholder="Message" />
        <br /><br />
        <button>Send</button>
      </form>
    </div>
  );
}