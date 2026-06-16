export default function Cards() {
  const items = [
    { title: "Today's Classes", value: "4" },
    { title: "Assignments", value: "2 Pending" },
    { title: "Upcoming Exams", value: "1" },
    { title: "Mood", value: "😊 Good" }
  ];

  return (
    <div className="cardGrid">
      {items.map((item, i) => (
        <div key={i} className="card">
          <h4>{item.title}</h4>
          <h2>{item.value}</h2>
        </div>
      ))}
    </div>
  );
}
