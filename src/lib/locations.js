export const DISTRICTS = {
  Madurai: ["Anna Nagar", "Thirupparankundram", "Koodal Nagar", "Teppakulam", "Avaniyapuram"],
  Chennai: ["T Nagar", "Velachery", "Anna Nagar", "Tambaram", "Adyar"],
  Coimbatore: ["Gandhipuram", "Peelamedu", "Saibaba Colony", "Singanallur"],
  Tiruchirappalli: ["Srirangam", "Thillai Nagar", "Woraiyur", "K.K. Nagar"],
  Salem: ["Fairlands", "Hasthampatti", "Suramangalam", "Alagapuram"],
  Tirunelveli: ["Palayamkottai", "Melapalayam", "Maharaja Nagar", "Perumalpuram"],
  Erode: ["Gandhiji Road", "Bhavani", "Gobichettipalayam", "Sathyamangalam"],
  Vellore: ["Katpadi", "Sathuvachari", "Gandhi Nagar", "Bagayam"],
  Thanjavur: ["Big Temple Area", "Medical College Road", "Nanjikottai", "Vallam"],
  Dindigul: ["Palani", "Oddanchatram", "Natham", "Kodaikanal"],
};

export const getDistricts = () => Object.keys(DISTRICTS);
export const getAreas = (district) => DISTRICTS[district] || [];
