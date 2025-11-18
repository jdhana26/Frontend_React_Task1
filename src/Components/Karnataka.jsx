import Cinema from "./Cinema";
import Traditional from "./Traditional";

function Karnataka() {
  return (
    <div style={{ marginBottom: "30px" }}>
      <h1>Karnataka</h1>

      <p>
        Karnataka is a warm and welcoming state.  
        It has modern cities like Bengaluru, old temples, beautiful waterfalls,  
        and a culture filled with kindness and hospitality.
      </p>

      <Cinema />
      <Traditional />
    </div>
  );
}

export default Karnataka;
