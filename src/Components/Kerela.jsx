import Festivals from "./Festivals";
import Tourist from "./Tourist";

function Kerela() {
  return (
    <div style={{ marginBottom: "30px" }}>
      <h1>Kerala</h1>

      <p>
        Kerala is known as “God’s Own Country” because of its natural beauty.  
        It has green forests, peaceful backwaters, and beautiful beaches.  
        The climate is calm, and the state is famous for its traditions and culture.
      </p>

      <Festivals />
      <Tourist />
    </div>
  );
}

export default Kerela;
