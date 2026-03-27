import express from "express";
import oracledb from "oracledb";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;

const dbConfig = {
  user: "dbms_user",
  password: "dbms123",
  connectString: "localhost/XEPDB1"
};

app.get("/", (req, res) => {
  res.send("Backend running 😤🔥");
});

app.get("/disasters", async (req, res) => {
  const conn = await oracledb.getConnection(dbConfig);
  const result = await conn.execute(`SELECT * FROM Disaster`);
  res.json(result.rows);
  await conn.close();
});

app.get("/areas", async (req, res) => {
  const conn = await oracledb.getConnection(dbConfig);
  const result = await conn.execute(`SELECT * FROM AffectedArea`);
  res.json(result.rows);
  await conn.close();
});

app.get("/shelters", async (req, res) => {
  const conn = await oracledb.getConnection(dbConfig);
  const result = await conn.execute(`SELECT * FROM Shelter`);
  res.json(result.rows);
  await conn.close();
});

app.get("/victims", async (req, res) => {
  const conn = await oracledb.getConnection(dbConfig);
  const result = await conn.execute(`SELECT * FROM Victims`);
  res.json(result.rows);
  await conn.close();
});

app.get("/resource", async (req, res) => {
  const conn = await oracledb.getConnection(dbConfig);
  const result = await conn.execute(`SELECT * FROM ResourceData`);
  res.json(result.rows);
  await conn.close();
});

app.get("/organisations", async (req, res) => {
  const conn = await oracledb.getConnection(dbConfig);
  const result = await conn.execute(`SELECT * FROM Organisation`);
  res.json(result.rows);
  await conn.close();
});

app.post("/add-resource", async (req, res) => {
  const { type, unit, expiry } = req.body;
  const conn = await oracledb.getConnection(dbConfig);

  await conn.execute(
    `INSERT INTO ResourceData (ResourceID, ResourceType, Unit, ExpiryDate)
    VALUES (resource_seq.NEXTVAL, :type, :unit, TO_DATE(:expiry, 'YYYY-MM-DD'))`,
    [type, unit, expiry],
    { autoCommit: true }
  );

  res.json({ message: "Resource added 🔥" });
  await conn.close();
});

app.post("/add-victim", async (req, res) => {
  const { name, age, gender, medical, shelterId } = req.body;

  const conn = await oracledb.getConnection(dbConfig);

  await conn.execute(
    `INSERT INTO Victims 
     (VictimID, Name, Age, Gender, MedicalNeeds, ShelterID)
     VALUES (victim_seq.NEXTVAL, :name, :age, :gender, :medical, :shelterId)`,

    {
      name,
      age,
      gender,
      medical,
      shelterId
    },

    { autoCommit: true }
  );

  res.json({ message: "Victim added 💥" });

  await conn.close();
});

app.post("/add-disaster", async (req, res) => {
  const { type, startDate, endDate, severity, status } = req.body;

  const conn = await oracledb.getConnection(dbConfig);

  await conn.execute(
    `INSERT INTO Disaster 
     (DisasterID, DisasterType, StartDate, EndDate, SeverityLevel, Status)
     VALUES (disaster_seq.NEXTVAL, :type, TO_DATE(:startDate, 'YYYY-MM-DD'), 
             TO_DATE(:endDate, 'YYYY-MM-DD'), :severity, :status)`,

    {
      type,
      startDate,
      endDate,
      severity,
      status
    },

    { autoCommit: true }
  );

  res.json({ message: "Disaster added 🌪️🔥" });

  await conn.close();
});

app.post("/add-shelter", async (req, res) => {
  const { name, location, capacity, occupancy, areaId } = req.body;
  const conn = await oracledb.getConnection(dbConfig);

  await conn.execute(
    `INSERT INTO Shelter (ShelterName, Location, Capacity, Occupancy, AreaID)
     VALUES (:name, :location, :capacity, :occupancy, :areaId)`,
    [name, location, capacity, occupancy, areaId],
    { autoCommit: true }
  );

  res.json({ message: "Shelter added 🏠" });
  await conn.close();
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000 😤🔥");
});