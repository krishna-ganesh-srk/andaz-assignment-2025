const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Root info route for convenience
app.get("/", (_req, res) => {
  res.json({
    name: "CareFinder API",
    version: "1.0.0",
    endpoints: {
      health: "/health",
      searchDoctors: "/api/doctors?q={query}&location={city}",
    },
  });
});

// Simple health check
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// Minimal mock search endpoint to support the UI
// Enriched to resemble the reference layout
const DOCTORS = [
  {
    id: "1",
    name: "Aesthetic Heart Dermatology & Cardiology Clinic",
    specialty: "Dermatologist",
    experienceYears: 12,
    locality: "Jayanagar, Bangalore",
    ratingPercent: 97,
    consultationFeeInr: 800,
    patientStories: 159,
    availabilityToday: true,
    clinic: "Aesthetic Heart Skin & Cardio",
  },
  {
    id: "2",
    name: "Dr. Sheelavathi Natraj",
    specialty: "Dermatologist",
    experienceYears: 21,
    locality: "JP Nagar, Bangalore",
    ratingPercent: 94,
    consultationFeeInr: 800,
    patientStories: 1506,
    availabilityToday: true,
    clinic: "Sapphire Skin And Aesthetics Clinic",
  },
  {
    id: "3",
    name: "Dr. Rohan Deshpande",
    specialty: "Dermatologist",
    experienceYears: 14,
    locality: "JP Nagar, Bangalore",
    ratingPercent: 96,
    consultationFeeInr: 600,
    patientStories: 854,
    availabilityToday: false,
    clinic: "RD Skin Care",
  },
  {
    id: "4",
    name: "Dr. Ananya Rao",
    specialty: "Dermatologist",
    experienceYears: 10,
    locality: "Jayanagar, Bangalore",
    ratingPercent: 93,
    consultationFeeInr: 700,
    patientStories: 432,
    availabilityToday: true,
    clinic: "Radiance Dermatology",
  },
  {
    id: "5",
    name: "Dr. Varun Kulkarni",
    specialty: "Dermatologist",
    experienceYears: 8,
    locality: "Koramangala, Bangalore",
    ratingPercent: 91,
    consultationFeeInr: 650,
    patientStories: 276,
    availabilityToday: true,
    clinic: "Derma+ Clinic",
  },
  {
    id: "6",
    name: "Dr. Priya Menon",
    specialty: "Dermatologist",
    experienceYears: 16,
    locality: "HSR Layout, Bangalore",
    ratingPercent: 95,
    consultationFeeInr: 900,
    patientStories: 1189,
    availabilityToday: false,
    clinic: "Glow Skin Centre",
  },
  {
    id: "7",
    name: "Dr. Karan Bhatt",
    specialty: "Dermatologist",
    experienceYears: 11,
    locality: "JP Nagar, Bangalore",
    ratingPercent: 92,
    consultationFeeInr: 750,
    patientStories: 623,
    availabilityToday: true,
    clinic: "SkinCraft JP Nagar",
  },
  {
    id: "8",
    name: "Dr. Neha Sinha",
    specialty: "Dermatologist",
    experienceYears: 9,
    locality: "BTM Layout, Bangalore",
    ratingPercent: 90,
    consultationFeeInr: 500,
    patientStories: 341,
    availabilityToday: true,
    clinic: "ClearSkin Clinic",
  },
  {
    id: "9",
    name: "Dr. Anil Kumar",
    specialty: "Pediatrician",
    experienceYears: 15,
    locality: "Indiranagar, Bangalore",
    ratingPercent: 92,
    consultationFeeInr: 700,
    patientStories: 510,
    availabilityToday: true,
    clinic: "Kidz Care Clinic",
  },
  {
    id: "10",
    name: "Dr. Shruti Iyer",
    specialty: "Gynecologist/Obstetrician",
    experienceYears: 13,
    locality: "Koramangala, Bangalore",
    ratingPercent: 93,
    consultationFeeInr: 850,
    patientStories: 768,
    availabilityToday: false,
    clinic: "Women's Wellness Centre",
  },
];

app.get("/api/doctors", (req, res) => {
  const { q = "", location = "" } = req.query;
  const query = String(q).toLowerCase();
  const loc = String(location).toLowerCase();

  const results = DOCTORS.filter((d) => {
    const matchesQuery =
      !query ||
      d.name.toLowerCase().includes(query) ||
      d.specialty.toLowerCase().includes(query);
    const matchesLocation = !loc || d.locality.toLowerCase().includes(loc);
    return matchesQuery && matchesLocation;
  });

  res.json({ total: results.length, results });
});

app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});


